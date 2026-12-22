// Audit every <loc> in public/sitemap.xml against the live site.
// Flags: non-2xx, redirects, homepage fallbacks, missing/wrong canonicals, or
// HTML that looks like the NotFound page. Writes audit-sitemap-report.json.
//
// Usage: node scripts/audit-sitemap.mjs [fetch-base] [concurrency] [output-path]
//                                       [canonical-base]

import { readFileSync } from "node:fs";
import { resolve, sep } from "node:path";
import { writeFileAtomicSync } from "./lib/atomic-write.mjs";

const BASE = process.argv[2] || "https://livingwitharthritis.org.uk";
const CONCURRENCY = Number(process.argv[3]) || 16;
const OUTPUT = process.argv[4] || "audit-sitemap-report.json";
const CANONICAL_BASE =
  process.argv[5] || "https://livingwitharthritis.org.uk";
const TIMEOUT_MS = 12_000;
// CI validates its generated artifact. A development static server may add
// directory redirects that are unrelated to production hosting behaviour.
const DIST_DIR = process.env.DIST_DIR ? resolve(process.env.DIST_DIR) : "";

const ALLOWED_SITEMAP_HOSTS = new Set([
  "livingwitharthritis.org.uk",
  "www.livingwitharthritis.org.uk",
]);

function pathFromSitemapLoc(loc) {
  try {
    const u = new URL(loc);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    if (!ALLOWED_SITEMAP_HOSTS.has(u.hostname.toLowerCase())) return null;
    const path = `${u.pathname}${u.search}` || "/";
    if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return null;
    return path;
  } catch {
    return null;
  }
}

const xml = readFileSync("public/sitemap.xml", "utf8");
const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => pathFromSitemapLoc(m[1]))
  .filter(Boolean)
  // Non-HTML assets (PDFs and similar) have no crawler HTML to audit; the
  // built-site audit checks the file itself instead.
  .filter((p) => !/\.(?!html$)[a-z0-9]{2,5}$/i.test(new URL(p, "http://localhost").pathname));
const sourceIndex = readFileSync("index.html", "utf8");
console.log(`[audit] ${paths.length} URLs vs ${BASE}`);

const textOf = (html, pattern) => {
  const value = html.match(pattern)?.[1] ?? "";
  return value
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
};
const titleOf = (html) => textOf(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
const h1Of = (html) => {
  // The shell also contains a hidden homepage boot hero. Inspect the route's
  // static article instead of treating that hidden heading as page content.
  const articleStart = html.search(/<article\b[^>]*\bid=["']static-article["']/i);
  const fallbackStart = html.search(/<div\b[^>]*\bid=["']seo-fallback["']/i);
  const start = articleStart >= 0 ? articleStart : fallbackStart;
  return textOf(start >= 0 ? html.slice(start) : html, /<h1[^>]*>([\s\S]*?)<\/h1>/i);
};
const canonicalOf = (html) => {
  const tag = html.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0];
  if (!tag) return "";
  return tag.match(/\bhref=["']([^"']+)["']/i)?.[1] ?? "";
};
const GENERIC_TITLE = titleOf(sourceIndex);
const GENERIC_H1 = h1Of(sourceIndex);

const NOT_FOUND_MARKERS = [
  "404 — Page Not Found",
  "404 - Page Not Found",
  "<title>Page Not Found",
  ">404<",
  "<title>404",
  "Oops! Page not found",
];

async function checkOne(path) {
  // Rebuild from trusted BASE + validated pathname (never fetch raw sitemap <loc>).
  let target;
  try {
    const u = new URL(path, BASE.endsWith("/") ? BASE : BASE + "/");
    if (u.origin !== new URL(BASE).origin) {
      return { url: path, status: 0, reason: "blocked-host" };
    }
    target = u.href;
  } catch {
    return { url: path, status: 0, reason: "bad-path" };
  }
  const ctl = AbortSignal.timeout(TIMEOUT_MS);
  try {
    let res;
    if (DIST_DIR) {
      const pathname = new URL(target).pathname;
      const file = /\.html$/i.test(pathname)
        ? resolve(DIST_DIR, `.${pathname}`)
        : resolve(DIST_DIR, `.${pathname}`, "index.html");
      if (!file.startsWith(DIST_DIR + sep)) {
        return { url: path, status: 0, reason: "bad-path" };
      }
      try {
        res = new Response(readFileSync(file, "utf8"), {
          status: 200,
          headers: { "content-type": "text/html" },
        });
      } catch {
        return { url: path, status: 404, reason: "missing-build-page" };
      }
    } else res = await fetch(target, {
      redirect: "manual",
      headers: { "user-agent": "lwa-sitemap-audit/1.0" },
      signal: ctl,
    });
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get("location") || "";
      return { url: path, status: res.status, reason: "redirect", to: loc };
    }
    if (res.status !== 200) {
      return { url: path, status: res.status, reason: "http-error" };
    }
    if (!/text\/html/i.test(res.headers.get("content-type") || "")) {
      return { url: path, status: 200, reason: "not-html" };
    }
    const buf = await res.text();
    const head = buf.slice(0, 250_000);
    const robotsTags = head.match(/<meta\b[^>]*\bname=["'](?:robots|googlebot|bingbot)["'][^>]*>/gi) || [];
    if (/\b(?:noindex|none)\b/i.test(res.headers.get("x-robots-tag") || "") ||
        robotsTags.some((tag) => /\bcontent=["'][^"']*\b(?:noindex|none)\b/i.test(tag))) {
      return { url: path, status: 200, reason: "noindex-in-sitemap" };
    }
    for (const m of NOT_FOUND_MARKERS) {
      if (head.includes(m)) {
        return { url: path, status: 200, reason: "not-found-page" };
      }
    }
    const title = titleOf(head);
    const h1 = h1Of(head);
    if (
      path !== "/" &&
      ((GENERIC_TITLE && title === GENERIC_TITLE) ||
        (GENERIC_H1 && h1 === GENERIC_H1))
    ) {
      return {
        url: path,
        status: 200,
        reason: "homepage-fallback",
        title,
        h1,
      };
    }
    const canonical = canonicalOf(head);
    const expectedCanonical = `${CANONICAL_BASE}${path}`;
    if (!canonical) {
      return { url: path, status: 200, reason: "missing-canonical" };
    }
    const canonicalCount = (head.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/gi) || []).length;
    if (canonicalCount !== 1) {
      return { url: path, status: 200, reason: "multiple-canonicals", count: canonicalCount };
    }
    if (canonical !== expectedCanonical) {
      return {
        url: path,
        status: 200,
        reason: "wrong-canonical",
        canonical,
        expectedCanonical,
      };
    }
    return null;
  } catch (e) {
    return { url: path, status: 0, reason: "fetch-error", error: String(e?.message || e) };
  }
}

const broken = [];
let done = 0;
const queue = paths.slice();
const workers = Array.from({ length: CONCURRENCY }, async () => {
  while (queue.length) {
    const u = queue.shift();
    const r = await checkOne(u);
    done++;
    if (r) broken.push(r);
    if (done % 50 === 0) console.log(`[audit] ${done}/${paths.length} (${broken.length} broken so far)`);
  }
});
await Promise.all(workers);

broken.sort((a, b) => a.url.localeCompare(b.url));
const report = {
  base: BASE,
  ...(DIST_DIR ? { dist: DIST_DIR } : {}),
  total: paths.length,
  broken: broken.length,
  ranAt: new Date().toISOString(),
  items: broken,
};
writeFileAtomicSync(OUTPUT, JSON.stringify(report, null, 2));
console.log(`[audit] DONE. ${broken.length} broken of ${paths.length}. → ${OUTPUT}`);

// Group summary
const byReason = {};
for (const b of broken) byReason[b.reason] = (byReason[b.reason] || 0) + 1;
console.log("[audit] by reason:", byReason);
// An empty sitemap or detected failures must fail the scheduled check.
// Keep writing the report first so CI can publish actionable evidence.
if (paths.length === 0 || broken.length > 0) process.exitCode = 1;
