#!/usr/bin/env node
/**
 * Keep public/_redirects in sync with scripts/seo-redirect-map.mjs
 * (exact path list). Run after changing blogRedirects or CITY_HUB_ALIASES.
 * `npm run seo:redirects` fails if exact map entries are missing from _redirects.
 *
 * Pattern / splat rules stay hand-authored in public/_redirects.
 *  */
import { readFileSync, existsSync } from "node:fs";
import { writeFileAtomicSync } from "./lib/atomic-write.mjs";
import { resolve } from "node:path";
import { exactRedirects } from "./seo-redirect-map.mjs";
import { buildVercelConfig, serializeVercelConfig } from "./lib/host-routing.mjs";

const REDIRECTS_PATH = resolve("public/_redirects");
const VERCEL_PATH = resolve("vercel.json");

function missingExactLines(body) {
  // Whole-line match only: a bare rule "/{slug} /blog/{dest} 301" is a
  // substring of the "/blog/{slug} /blog/{dest} 301" line, so includes()
  // reported bare legacy rules present when they were absent (or chained
  // via /blog/{slug}).
  const present = new Set(body.split(/\r?\n/).map((line) => line.trim()));
  const missing = [];
  for (const { from, to } of exactRedirects()) {
    const line = `${from} ${to} 301`;
    if (!present.has(line)) missing.push(line);
  }
  return missing;
}

export function vercelRedirectsDrift(redirectsBody) {
  if (!existsSync(VERCEL_PATH)) {
    return ["vercel.json is missing — run node scripts/sync-host-redirects.mjs"];
  }
  const expected = serializeVercelConfig(buildVercelConfig(redirectsBody));
  const actual = readFileSync(VERCEL_PATH, "utf8");
  if (actual !== expected) {
    return ["vercel.json has drifted from public/_redirects — run node scripts/sync-host-redirects.mjs"];
  }
  return [];
}

export function hostRedirectsDrift() {
  const failures = [];
  if (!existsSync(REDIRECTS_PATH)) {
    failures.push("public/_redirects is missing");
    return failures;
  }
  const body = readFileSync(REDIRECTS_PATH, "utf8");
  for (const line of missingExactLines(body)) {
    const [from, to] = line.split(" ");
    failures.push(
      `public/_redirects missing exact rule: ${from} → ${to} — run node scripts/sync-host-redirects.mjs`,
    );
  }
  failures.push(...vercelRedirectsDrift(body));
  return failures;
}

/**
 * Sync exact map rules into public/_redirects (keeps comments/patterns).
 * A source already present with a different destination (e.g. a bare
 * legacy slug chained via /blog/{legacy}) is rewritten in place, because
 * hosts apply the first matching rule — an appended duplicate would be
 * dead. Genuinely absent sources are appended.
 */
export function writeHostRedirects() {
  if (!existsSync(REDIRECTS_PATH)) {
    throw new Error("public/_redirects is missing");
  }
  let body = readFileSync(REDIRECTS_PATH, "utf8");
  const missing = missingExactLines(body);
  if (!missing.length) {
    console.log("[host-redirects] public/_redirects already contains the exact map");
    return;
  }
  const lines = body.split("\n");
  const append = [];
  let rewritten = 0;
  for (const line of missing) {
    const [from] = line.split(" ");
    const idx = lines.findIndex((existing) => {
      const parts = existing.trim().split(/\s+/);
      return parts.length >= 3 && parts[0] === from && parts[2] === "301";
    });
    if (idx >= 0) {
      lines[idx] = line;
      rewritten += 1;
    } else {
      append.push(line);
    }
  }
  body = lines.join("\n");
  if (append.length) {
    const block = [
      "",
      "# --- Exact map sync (from scripts/seo-redirect-map.mjs; do not drop) ---",
      ...append,
      "",
    ].join("\n");
    if (!body.endsWith("\n")) body += "\n";
    body += block;
  }
  writeFileAtomicSync(REDIRECTS_PATH, body);
  console.log(
    `[host-redirects] rewrote ${rewritten} and appended ${append.length} exact rules in public/_redirects`,
  );
}

export function writeVercelRedirects() {
  const body = readFileSync(REDIRECTS_PATH, "utf8");
  const next = serializeVercelConfig(buildVercelConfig(body));
  if (existsSync(VERCEL_PATH) && readFileSync(VERCEL_PATH, "utf8") === next) {
    console.log("[host-redirects] vercel.json already matches public/_redirects");
    return;
  }
  writeFileAtomicSync(VERCEL_PATH, next);
  console.log("[host-redirects] wrote vercel.json from public/_redirects");
}

const isCheck = process.argv.includes("--check");
if (isCheck) {
  const failures = hostRedirectsDrift();
  if (failures.length) {
    for (const f of failures) console.error(`✗ ${f}`);
    process.exit(1);
  }
  console.log("✓ public/_redirects contains exact redirects from the map");
} else if (process.argv[1]?.includes("sync-host-redirects")) {
  writeHostRedirects();
  writeVercelRedirects();
}
