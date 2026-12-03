/**
 * Builds a plain text companion from the same prerendered pages visitors get.
 * This runs after `next build`, so it contains the final visible page copy.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const APP_BUILD = join(ROOT, ".next", "server", "app");
const PUBLIC = join(ROOT, "public");
const SITE = "https://datanox.io";
const pages = [
  ["/", "Home"],
  ["/governance-performance/", "Governance and Performance"],
  ["/insurance-brokers-management-system/", "Insurance"],
  ["/services/", "Platform Services"],
  ["/education/", "Education"],
  ["/company/", "Company"],
  ["/case-studies/", "Case Studies"],
];

function decodeEntities(text) {
  return text
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
      String.fromCodePoint(Number.parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, dec) =>
      String.fromCodePoint(Number.parseInt(dec, 10)),
    );
}

function visibleText(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  if (!main) throw new Error("Built route has no main content.");

  return decodeEntities(
    main
      .replace(/<(script|style|svg|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
      .replace(/<li\b[^>]*>/gi, "\n• ")
      .replace(/<\/(p|h[1-6]|li|section|article|div|blockquote|br)\s*>/gi, "\n")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/[\t\f\v ]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const sections = pages.map(([route, title]) => {
  const file = route === "/"
    ? join(APP_BUILD, "index.html")
    : join(APP_BUILD, `${route.slice(1).replace(/\/$/, "")}.html`);
  const html = readFileSync(file, "utf8");
  return `## ${title}\nSource: ${SITE}${route}\n\n${visibleText(html)}`;
});

writeFileSync(
  join(PUBLIC, "llms-full.txt"),
  ["# Datanox full page text", "", ...sections, ""].join("\n\n"),
);

console.log(`llms-full.txt written: ${pages.length} prerendered pages`);
