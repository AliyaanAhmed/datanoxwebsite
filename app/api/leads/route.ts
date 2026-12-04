import { randomUUID } from "node:crypto";

import { put } from "@vercel/blob";
import { DATANOX_EMAIL_LOGO_BASE64 } from "@/lib/datanox-email-logo";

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

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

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
    ? "Paper Download"
    : record.kind === "partner"
      ? "Partner Enquiry"
      : record.data.intent === "demo"
        ? "Demo Enquiry"
        : "Contact Enquiry";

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

  const visibleFields = fields.filter(([, value]) => Boolean(value));
  const textBody = [
    `Datanox  /  Website Enquiry`,
    "",
    `New ${kindLabel}`,
    "A new enquiry was submitted through the Datanox website.",
    "",
    "Enquiry Details",
    ...visibleFields.map(([label, value]) =>
      `${label}: ${(value ?? "").replace(/\r?\n/g, "\n  ")}`,
    ),
    "",
    "Submission Reference",
    `Reference: ${record.id}`,
    `Received: ${record.submitted_at} UTC`,
    `Page: ${record.context.page_path}`,
  ].join("\n");
  const detailRows = visibleFields
    .map(([label, value], index) => {
      const safeValue = escapeHtml(value ?? "").replace(/\r?\n/g, "<br>");
      const rowBackground = index % 2 === 0 ? "#ffffff" : "#faf9f7";
      return `<tr>
        <td width="150" style="width:150px;padding:13px 16px;border-bottom:1px solid #eeeae5;background-color:${rowBackground};color:#71685f;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:600;line-height:1.5;vertical-align:top;">${escapeHtml(label)}</td>
        <td style="padding:13px 16px;border-bottom:1px solid #eeeae5;background-color:${rowBackground};color:#29251f;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;vertical-align:top;">${safeValue}</td>
      </tr>`;
    })
    .join("");
  const htmlBody = `<!doctype html>
<html lang="en">
  <head><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta http-equiv="Content-Type" content="text/html; charset=UTF-8"></head>
  <body style="margin:0;padding:0;background-color:#f2f1ee;color:#29251f;font-family:Arial,Helvetica,sans-serif;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">New ${escapeHtml(kindLabel)} received by Datanox. Open for the submission details.</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;background-color:#f2f1ee;">
      <tr>
        <td align="center" style="padding:32px 14px;">
          <table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:640px;background-color:#ffffff;border:1px solid #e6e2dc;">
            <tr>
              <td style="padding:20px 30px;background-color:#ffffff;border-bottom:3px solid #f47b20;">
                <img src="cid:datanox-logo" width="120" height="23" alt="Datanox" style="display:inline-block;width:120px;height:auto;border:0;vertical-align:middle;">
                <span style="float:right;padding-top:5px;color:#71685f;font-size:13px;font-weight:600;">Website Notification</span>
              </td>
            </tr>
            <tr>
              <td style="padding:32px 30px 22px;">
                <p style="margin:0 0 12px;color:#d45b0b;font-size:13px;font-weight:700;">New Website Enquiry</p>
                <h1 style="margin:0;color:#211d19;font-size:26px;line-height:1.25;font-weight:700;">${escapeHtml(kindLabel)}</h1>
                <p style="margin:12px 0 0;color:#6d665f;font-size:15px;line-height:1.65;">A new enquiry has arrived. The details are below; you can reply directly to the sender from your email client.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:0 30px 28px;">
                <p style="margin:0 0 10px;color:#514a43;font-size:15px;font-weight:700;">Enquiry Details</p>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;border:1px solid #eeeae5;border-collapse:collapse;">
                  ${detailRows}
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 30px;background-color:#f8f7f5;border-top:1px solid #e9e5df;">
                <p style="margin:0 0 8px;color:#514a43;font-size:13px;font-weight:700;">Submission Reference</p>
                <p style="margin:0;color:#777067;font-size:12px;line-height:1.8;">${escapeHtml(record.id)}<br>Received ${escapeHtml(record.submitted_at)} UTC<br>Page: ${escapeHtml(record.context.page_path)}</p>
              </td>
            </tr>
          </table>
          <p style="margin:16px 0 0;color:#8a837b;font-size:11px;line-height:1.5;">Automated notification from the Datanox website.</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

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
        html: htmlBody,
        attachments: [
          {
            filename: "datanox-navbar-email.png",
            content: DATANOX_EMAIL_LOGO_BASE64,
            content_type: "image/png",
            content_id: "datanox-logo",
          },
        ],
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
