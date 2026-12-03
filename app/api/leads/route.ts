import { randomUUID } from "node:crypto";

import { put } from "@vercel/blob";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UTM_FIELDS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "msclkid",
] as const;

type LeadKind = "contact" | "partner" | "paper";
type JsonObject = Record<string, unknown>;

function text(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  return value.trim().replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").slice(0, max);
}

function errorResponse(status: number, error: string) {
  return Response.json(
    { ok: false, error },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

function cleanReferrer(value: unknown): string {
  const referrer = text(value, 2000);
  if (!referrer || referrer === "direct") return "direct";
  try {
    const url = new URL(referrer);
    return `${url.origin}${url.pathname}`.slice(0, 1000);
  } catch {
    return "direct";
  }
}

function cleanContext(body: JsonObject) {
  const rawPath = text(body.page_path, 500);
  const pagePath = rawPath?.startsWith("/") && !rawPath.startsWith("//")
    ? rawPath
    : "/";
  const utm: Record<string, string> = {};

  for (const key of UTM_FIELDS) {
    const value = text(body[key], 200);
    if (value) utm[key] = value;
  }

  return {
    page_path: pagePath,
    referrer: cleanReferrer(body.referrer),
    timezone: text(body.timezone, 100) ?? "unknown",
    language: text(body.language, 35) ?? "unknown",
    ...utm,
  };
}

function cleanLead(body: JsonObject, kind: LeadKind) {
  const fields: Record<string, string | null> = kind === "paper"
    ? {
        name: text(body.name, 200),
        email: text(body.email, 254),
        industry: text(body.industry, 120),
        paper: text(body.paper, 200),
        file: text(body.file, 500),
      }
    : {
        name: text(body.name, 200),
        email: text(body.email, 254),
        organisation: text(body.organisation, 200),
        role: text(body.role, 120) ?? "",
        product: text(body.product, 160),
        sector: text(body.sector, 120),
        message: text(body.message, 4000),
        intent: text(body.intent, 40) ?? "",
      };

  if (Object.values(fields).some((value) => value === null)) return null;
  const cleanFields = Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, value ?? ""]),
  ) as Record<string, string>;
  if (!cleanFields.name || !cleanFields.email || !EMAIL_RE.test(cleanFields.email)) return null;

  if (kind === "paper") {
    if (
      !cleanFields.industry ||
      !cleanFields.paper ||
      !cleanFields.file.startsWith("/papers/")
    ) {
      return null;
    }
  } else if (
    !cleanFields.organisation ||
    !cleanFields.product ||
    !cleanFields.sector ||
    !cleanFields.message
  ) {
    return null;
  }

  return cleanFields;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) {
        return errorResponse(403, "origin_not_allowed");
      }
    } catch {
      return errorResponse(403, "origin_not_allowed");
    }
  }

  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return errorResponse(415, "json_required");
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BODY_BYTES) return errorResponse(413, "payload_too_large");

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return errorResponse(400, "invalid_request");
  }
  if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
    return errorResponse(413, "payload_too_large");
  }

  let body: JsonObject;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return errorResponse(400, "invalid_payload");
    }
    body = parsed as JsonObject;
  } catch {
    return errorResponse(400, "invalid_json");
  }

  // Treat a filled honeypot as accepted but discard it without writing data.
  if (text(body["company-website"], 500)) {
    return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  }

  const kindValue = body.kind;
  if (kindValue !== "contact" && kindValue !== "partner" && kindValue !== "paper") {
    return errorResponse(400, "invalid_kind");
  }

  const lead = cleanLead(body, kindValue);
  if (!lead) return errorResponse(400, "invalid_fields");

  const now = new Date();
  const id = randomUUID();
  const year = String(now.getUTCFullYear());
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  const day = String(now.getUTCDate()).padStart(2, "0");
  const record = {
    schema_version: 1,
    id,
    kind: kindValue,
    submitted_at: now.toISOString(),
    data: lead,
    context: cleanContext(body),
  };

  try {
    await put(`leads/${year}/${month}/${day}/${id}.json`, JSON.stringify(record, null, 2), {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: false,
    });
  } catch {
    // Never include submitted values or storage credentials in logs or replies.
    console.error("Lead JSON could not be saved to private Blob storage.");
    return errorResponse(503, "storage_unavailable");
  }

  return Response.json({ ok: true }, { status: 201, headers: { "Cache-Control": "no-store" } });
}
