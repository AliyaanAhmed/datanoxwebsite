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
type StoredLead = {
  id: string;
  kind: LeadKind;
  submitted_at: string;
  data: Record<string, string>;
  context: { page_path: string };
};

const LEAD_NOTIFICATION_TO = "info@datanox.io";

async function sendLeadNotification(record: StoredLead) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Lead was saved, but its email notification was skipped: RESEND_API_KEY is missing.", {
      leadId: record.id,
    });
    return;
  }

  const configuredSender = process.env.RESEND_EMAIL_DOMAIN?.trim() || "datanox.io";
  const senderAddress = configuredSender.includes("@")
    ? configuredSender
    : `website@${configuredSender}`;
  if (!EMAIL_RE.test(senderAddress)) {
    console.error("Lead was saved, but its email notification was skipped: RESEND_EMAIL_DOMAIN is invalid.", {
      leadId: record.id,
    });
    return;
  }

  const kindLabel = record.kind === "paper"
    ? "paper download"
    : record.kind === "partner"
      ? "partner enquiry"
      : record.data.intent === "demo"
        ? "demo enquiry"
        : "contact enquiry";

  const fields: Array<[string, string | undefined]> = [
    ["Name", record.data.name],
    ["Email", record.data.email],
    ["Organisation", record.data.organisation],
    ["Role", record.data.role],
    ["Product", record.data.product],
    ["Sector", record.data.sector],
    ["Industry", record.data.industry],
    ["Paper", record.data.paper],
    ["File", record.data.file],
    ["Message", record.data.message],
  ];

  const textBody = [
    `A new ${kindLabel} was submitted on the Datanox website.`,
    "",
    "Submission details:",
    ...fields
      .filter(([, value]) => Boolean(value))
      .map(([label, value]) => `${label}:\n${value}`),
    "",
    `Submission ID: ${record.id}`,
    `Submitted at (UTC): ${record.submitted_at}`,
    `Page: ${record.context.page_path}`,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Datanox Website <${senderAddress}>`,
        to: [LEAD_NOTIFICATION_TO],
        reply_to: record.data.email,
        subject: `New ${kindLabel} from the Datanox website`,
        text: textBody,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error("Lead was saved, but Resend could not send its notification.", {
        leadId: record.id,
        status: response.status,
      });
    }
  } catch {
    // The Blob record is already safely stored. Keep the form submission
    // successful even if Resend is temporarily unavailable.
    console.error("Lead was saved, but its email notification could not be sent.", {
      leadId: record.id,
    });
  }
}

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
  const record: StoredLead & { schema_version: number } = {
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

  await sendLeadNotification(record);

  return Response.json({ ok: true }, { status: 201, headers: { "Cache-Control": "no-store" } });
}
