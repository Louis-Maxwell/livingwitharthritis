#!/usr/bin/env node
/**
 * Post-build: write a tiny redirect document at every exact stub path.
 *
 * The live host (Lovable CDN) ignores public/_redirects
 * and serves the homepage SPA shell as HTTP 200 for unknown paths. That
 * is the GSC soft-404. A real file at dist/<path>/index.html wins over
 * the SPA fallback, so crawlers receive noindex + canonical (and browsers
 * run location.replace immediately) instead of the homepage shell.
 * No meta-refresh is used: search engines flag it.
 *
 * Hosts that honour public/_redirects still emit a real 301/308
 * and never reach these files.
 */
import { mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildRedirectHtml, exactRedirects } from "./seo-redirect-map.mjs";

const DIST = resolve("dist");
const GREATER_MANCHESTER_ALIAS = {
  from: "/regions/greater-manchester",
  to: "/regions/north-west",
};

function blogSocialMetadata() {
  const file = resolve("scripts/blog-head-data.json");
  if (!existsSync(file)) return {};
  const data = JSON.parse(readFileSync(file, "utf8"));
  return Object.fromEntries(Object.entries(data).filter(([path, head]) =>
    path.startsWith("/blog/") && head?.article?.is_published === true &&
    typeof head.title === "string" && head.title.trim() &&
    typeof head.description === "string" && head.description.trim(),
  ));
}

export function writeRedirectHtml(distDir = DIST) {
  const socialByPath = blogSocialMetadata();
  const pairs = exactRedirects();
  let written = 0;
  for (const { from, to } of pairs) {
    const file = join(distDir, from.replace(/^\//, ""), "index.html");
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, buildRedirectHtml(from, to, socialByPath[to] || null));
    written++;
  }
  // This old URL already navigates to North West in RegionHub. Materialise
  // only its correct first-response canonical, without adding noindex.
  const { from, to } = GREATER_MANCHESTER_ALIAS;
  if (!pairs.some((pair) => pair.from === from)) {
    const file = join(distDir, from.slice(1), "index.html");
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, buildRedirectHtml(from, to, null, { canonicalOnly: true }));
    pairs.push(GREATER_MANCHESTER_ALIAS);
    written++;
  }
  return { written, pairs };
}

function isDirectRun() {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    return fileURLToPath(import.meta.url) === resolve(entry);
  } catch {
    return /write-redirect-html\.mjs$/.test(entry);
  }
}

if (isDirectRun()) {
  if (!existsSync(join(DIST, "index.html"))) {
    console.warn("[redirect-html] dist/index.html missing — skipping");
    process.exit(0);
  }
  const { written } = writeRedirectHtml();
  console.log(`[redirect-html] wrote ${written} stub redirect documents under dist/`);
}
