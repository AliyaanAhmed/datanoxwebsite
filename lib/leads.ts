import { site } from "@/content/site";

/**
 * Where a person can go when the endpoint is not configured or is failing.
 *
 * Null until Datanox confirms a published address. The current site shows no
 * email address, so inventing one would put a possibly dead address in front
 * of somebody whose message has just failed to send.
 */
export const FALLBACK_EMAIL: string | null = site.unconfirmed.contactEmail;

export type LeadKind = "contact" | "partner" | "paper";

export type LeadPayload = Record<string, string> & {
  kind: LeadKind;
};

/**
 * The context fields, collected in the browser.
 *
 * These are contextual values the browser can provide. The server adds the
 * authoritative submission time and deliberately does not store IP data.
 */
export function pageContext(): Record<string, string> {
  if (typeof window === "undefined") return {};

  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  for (const key of [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "gclid",
    "msclkid",
  ]) {
    const value = params.get(key);
    if (value) utm[key] = value.slice(0, 200);
  }

  return {
    ...utm,
    page_path: window.location.pathname,
    referrer: document.referrer || "direct",
    timezone:
      Intl.DateTimeFormat().resolvedOptions().timeZone || "unknown",
    language: navigator.language || "unknown",
  };
}

export type SubmitResult =
  | { ok: true }
  | { ok: false; reason: "network" | "rejected" };

/**
 * Post a lead to our same-origin Vercel Route Handler. The Blob token stays
 * server-side and is never included in the browser bundle.
 */
export async function submitLead(payload: LeadPayload): Promise<SubmitResult> {
  try {
    const response = await fetch("/api/leads/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...pageContext(),
        ...payload,
        "company-website": "",
      }),
    });
    if (!response.ok) return { ok: false, reason: "rejected" };
    const result = (await response.json().catch(() => null)) as
      | { ok?: boolean }
      | null;
    if (result?.ok !== true) return { ok: false, reason: "rejected" };
    if (typeof window !== "undefined") {
      document.dispatchEvent(
        new CustomEvent("datanox:lead-success", {
          detail: {
            kind: payload.kind,
            product: payload.product ?? "",
            sector: payload.sector ?? "",
            role: payload.role ?? "",
          },
        }),
      );
    }
    return { ok: true };
  } catch {
    // A CORS failure and a dropped connection are indistinguishable here.
    // Both mean the same thing to the person filling the form in.
    return { ok: false, reason: "network" };
  }
}

/** Industries offered on the gated download. Kept short deliberately. */
export const INDUSTRIES = [
  "Government and public sector",
  "Financial services and insurance",
  "Not for profit",
  "Education",
  "Energy and resources",
  "Technology or consulting",
  "Other",
];
