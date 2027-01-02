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

// Deliberately static: no request, route variable or generated data enters
// the script. Keep this literal aligned with the existing RegionHub alias.
const GREATER_MANCHESTER_HTML = `<!DOCTYPE html>
<html lang="en-GB">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Moved permanently to https://livingwitharthritis.org.uk/regions/north-west | Living With Arthritis</title>
    <meta name="description" content="This URL (/regions/greater-manchester) has permanently moved to https://livingwitharthritis.org.uk/regions/north-west. Use the destination page on Living With Arthritis." />
    <link rel="canonical" href="https://livingwitharthritis.org.uk/regions/north-west" />
    <meta property="og:title" content="Moved permanently to https://livingwitharthritis.org.uk/regions/north-west | Living With Arthritis" />
    <meta property="og:description" content="This URL (/regions/greater-manchester) has permanently moved to https://livingwitharthritis.org.uk/regions/north-west. Use the destination page on Living With Arthritis." />
    <meta property="og:url" content="https://livingwitharthritis.org.uk/regions/north-west" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Living With Arthritis" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="Moved permanently to https://livingwitharthritis.org.uk/regions/north-west | Living With Arthritis" />
    <meta name="twitter:description" content="This URL (/regions/greater-manchester) has permanently moved to https://livingwitharthritis.org.uk/regions/north-west. Use the destination page on Living With Arthritis." />
    <script>location.replace("/regions/north-west");</script>
  </head>
  <body>
    <main>
      <h1>This URL has permanently moved</h1>
      <p>The page at <code>/regions/greater-manchester</code> is no longer published. Continue on the current page:</p>
      <p><a href="/regions/north-west">https://livingwitharthritis.org.uk/regions/north-west</a></p>
      <p>Living With Arthritis (charity 1218461). If you followed an old bookmark or search result, update it to the link above.</p>
    </main>
  </body>
</html>
`;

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
  const { from } = GREATER_MANCHESTER_ALIAS;
  if (!pairs.some((pair) => pair.from === from)) {
    const file = join(distDir, from.slice(1), "index.html");
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, GREATER_MANCHESTER_HTML);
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
