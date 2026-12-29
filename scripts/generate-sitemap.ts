// Auto-generates public/sitemap.xml.
// Runs via `predev` and `prebuild` hooks. Discovers static routes from
// src/App.tsx and dynamic routes from data files and local JSON.
//
// Growth-lever policy (not SEO theatre):
//   - List indexable visitor-job URLs Google should crawl.
//   - Omit thin/utility shells (search UI, AI meta pages, product SKUs, etc.).
//   - Emit <lastmod> in W3C date form (YYYY-MM-DD) when a real date is
//     known; omit it rather than inventing one.
//   - Prefer the newest real date we can evidence: the last git commit that
//     touched the page's source file (only when git history is trustworthy —
//     see gitFileDates), a real content date (blog JSON, head-data updatedAt /
//     lastReviewed / dateModified, a literal date in the page source, or a
//     shared review date the template actually renders), and the date the
//     previous committed sitemap already published for that URL.
//   - Keeping the previous sitemap date as a floor reverses the old "do not
//     keep a previous sitemap date" rule, deliberately: the hosting build
//     (Lovable) runs from a shallow/no-history checkout, where every file's
//     "last commit" is the single HEAD commit, so git alone flattened
//     1,088/1,102 live lastmods to the build date (audit, 13 Dec 2026). The
//     committed sitemap is the one artefact that survives into that build
//     carrying the honest per-URL spread, so a date we have already
//     published must never move backwards just because a later build could
//     not see the history behind it. The floor is still guarded: if >90% of
//     prior dates are identical the prior sitemap is itself flattened and
//     is ignored, so a bad run cannot perpetuate itself.
//   - Blog posts take <lastmod> from the post's own recorded date (its date,
//     updated_at, or a recorded content change), never from git history and
//     never from the previous sitemap. A squash merge re-dates every file it
//     carries, so git would publish the merge date and the floor would keep it.
//   - Never stamp the build date. A build is not a content change; when no
//     real date exists (genuinely new URL, no history), omit <lastmod>.
//   - Omit <priority> and <changefreq> — Google ignores them.
//
// Run manually:  bun scripts/generate-sitemap.ts

import { execFileSync } from "node:child_process";
import { writeFileSync, readFileSync, existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { assertSafeBlogInventory } from "../src/lib/seoBuildSafety";
import { exactRedirectPathSet } from "./seo-redirect-map.mjs";
// @ts-expect-error plain .mjs helper
import { reviewRecordFor } from "./lib/review-records.mjs";
import { readBlogCatalog } from "./lib/blog-posts.mjs";
import { blogContentLastmod } from "./lib/content-lastmod.mjs";
import {
  BLOG_CATEGORY_KEYS,
  canonicalBlogCategoryKey,
} from "../src/data/blogCategories";
const BASE_URL = "https://livingwitharthritis.org.uk";

/** Newest commit date per tracked path. First sighting wins because git log is newest-first. */
function gitFileDates(): Map<string, string> {
  const out = new Map<string, string>();
  let log = "";
  try {
    // A shallow checkout (the hosting build) has truncated history: the one
    // visible commit appears to have touched every file, so its date would
    // flatten every lastmod to that commit/build date. Distrust git then
    // and let content dates + the previous committed sitemap carry lastmod.
    const shallow = execFileSync("git", ["rev-parse", "--is-shallow-repository"], {
      encoding: "utf8",
    }).trim();
    if (shallow === "true") {
      console.warn("[sitemap] shallow git history; ignoring git dates for lastmod");
      return out;
    }
    log = execFileSync("git", ["log", "--pretty=format:COMMIT %cs", "--name-only"], {
      encoding: "utf8",
      maxBuffer: 128 * 1024 * 1024,
    });
  } catch {
    return out;
  }
  const commitDates = new Set<string>();
  let date = "";
  for (const line of log.split("\n")) {
    if (line.startsWith("COMMIT ")) {
      date = line.slice(7);
      commitDates.add(date);
    } else if (line && date && !out.has(line)) out.set(line, date);
  }
  // A single distinct commit date (depth-1 clone, fresh import, squashed
  // snapshot) carries no per-file history either — same flattening risk.
  if (commitDates.size <= 1) {
    console.warn("[sitemap] git history has <=1 distinct commit date; ignoring git dates for lastmod");
    return new Map();
  }
  return out;
}

function staticRouteFiles(): Map<string, string> {
  const app = read("src/App.tsx");
  const compToFile = new Map<string, string>();
  const lazyRe = /const\s+(\w+)\s*=\s*(?:lazy|lazyWithRetry)\(\s*\(\)\s*=>\s*import\(["']([^"']+)["']\)/g;
  let match: RegExpExecArray | null;
  while ((match = lazyRe.exec(app)) !== null) {
    compToFile.set(match[1], match[2].replace(/^\.\//, "src/"));
  }
  const routeFiles = new Map<string, string>();
  const routeRe = /<Route\s+path="([^"]+)"\s+element=\{\s*(?:<GuideLayout[^>]*>)?\s*<(\w+)/g;
  while ((match = routeRe.exec(app)) !== null) {
    const file = compToFile.get(match[2]);
    if (!file || match[1].includes(":")) continue;
    const withExt = /\.(tsx|ts|jsx|js)$/.test(file) ? file : `${file}.tsx`;
    routeFiles.set(match[1], withExt);
  }
  return routeFiles;
}

function sourceFileFor(path: string, routeFiles: Map<string, string>): string | undefined {
  if (path.startsWith("/blog/") && !path.startsWith("/blog/category/") && path !== "/blog/archive") {
    const slug = path.slice("/blog/".length);
    if (slug && !slug.includes("/")) return `src/content/blog/posts/${slug}.json`;
  }
  if (routeFiles.has(path)) return routeFiles.get(path);
  if (path.startsWith("/faq/")) return "src/data/faqArticles.ts";
  if (path.startsWith("/library/")) return "src/data/healthTopics.ts";
  if (path.startsWith("/glossary")) return "src/data/glossary-content.ts";
  if (path.startsWith("/daily-tips/")) return "src/data/dailyTips.ts";
  if (path.startsWith("/arthritis-support/")) return "src/data/ukCities.ts";
  if (path.startsWith("/pets")) return "src/data/pets-arthritis.generated.ts";
  if (path.startsWith("/guides/")) return "src/data/comparison-content.ts";
  if (path.startsWith("/exercises/")) return "src/data/exerciseJointMatrix.ts";
  if (/^\/conditions\/[^/]+\/[^/]+$/.test(path)) return "src/data/conditionSubpages.ts";
  return undefined;
}
const CONTENT_MODIFICATIONS = JSON.parse(readFileSync(resolve("src/data/content-modifications.json"), "utf8")) as Record<string, { modified: string; change: string }>;

interface SitemapEntry {
  path: string;
  lastmod?: string;
}

interface BlogPostEntry {
  slug: string;
  lastmod?: string;
  category?: string;
}

interface BlogInventory {
  posts: BlogPostEntry[];
  source: "local-json" | "checked-in-fallback";
}

const read = (p: string) => readFileSync(resolve(p), "utf8");
const BLOG_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// ---------- 1. STATIC ROUTES (parsed from App.tsx) ----------
// Keep in sync with Disallow rules in public/robots.txt — search engines
// flag URLs that appear in sitemap.xml but are blocked by robots.txt.
// Intentionally excluded (private / utility — also noindex via SeoHead):
//   /auth, /admin*, /donation-result, /unsubscribe, /newsletter/confirm,
//   /sitemap, /site-index, /debug/*
// /chat (Help & Support) IS public and IS included in the sitemap.
//
// Also excluded: ALIAS routes whose canonical <link> points to a different
// canonical URL. Including these triggers Semrush "incorrect pages in
// sitemap" (canonical mismatch). Alias route → canonical page:
//   /conditions/elbow-pain              → /conditions/elbow-arthritis
//   /conditions/axial-spondyloarthritis → /conditions/ankylosing-spondylitis
const STATIC_EXCLUDE = new Set([
  "*",
  "/auth",
  "/admin",
  "/admin/appointments",
  "/admin/psi",
  "/admin/emails",
  "/admin/seo-health",
  "/admin/distribute",
  "/admin/rank-tracker",
  "/admin/content-refresh",
  "/admin/backlinks",
  "/admin/chat-feedback",
  "/admin/keyword-strategy",
  "/donation-result",
  "/donation-result/success",
  "/unsubscribe",
  "/newsletter/confirm",
  "/sitemap",
  "/buddy/match",
  // Alias / non-canonical routes (canonical points elsewhere)
  "/conditions/elbow-pain",
  "/conditions/axial-spondyloarthritis",
  "/conditions/calcific-tendinitis",
  // Same hub as /conditions/foot-and-ankle-arthritis (canonical). Keep live for
  // visitor typos; never advertise aliases in XML (crawl-budget / duplicate loc).
  "/conditions/ankle-arthritis",
  "/conditions/foot-arthritis",
  // Thin / utility shells — keep live, do not advertise in XML sitemap.
  // Visitor-job hubs (pain, conditions, benefits-PIP, Access to Work / disability
  // support, falls, exercises) stay included via App.tsx discovery.
  "/search",
  "/seo-content-framework",
  // AI/AEO trust pages are intentionally indexable: they give answer engines
  // clear attribution, citation, source and crawler-policy signals.
  // /credits and /site-index are real pages (attribution list and A–Z index).
  // They stay in the sitemap. Draft stubs below stay out.
  "/gallery",
  "/shop",
  "/buddy",
  // Draft StubPage routes are useful to visitors but are noindex until their
  // service claims and editorial content have been approved.
  // /events and /volunteer returned to noindex 24 Dec 2026: no current
  // events programme or open volunteer roles are published, so they must
  // not be advertised. /guides/insurance-coverage, /advocacy and /research
  // remain indexable. The routes below are noindex drafts.
  "/events",
  "/volunteer",
  "/tools/find-specialist",
  "/research/clinical-trials",
  "/research/grants",
]);

// Prefix-based exclusions for entire route trees that must never appear in
// the sitemap. These are protected, admin-only, or internal redirect/utility
// routes — indexing them would surface auth walls or empty pages to Google
// and trigger Lovable's "sitemap needs attention" warning.
//   /admin*    — admin dashboards (role-gated)
//   /debug*    — internal debug tools
//   /auth      — login/signup flow
//   /dashboard — authenticated user area
//   /checkout  — Stripe redirect target
//   /callback  — OAuth callback handlers
const EXCLUDE_PREFIXES = ["/admin", "/debug", "/auth", "/dashboard", "/checkout", "/callback", "/.lovable"];

function parseNavigateAliasPaths(): Set<string> {
  // <Route path="/zakat" element={<Navigate to="/donate" replace />} />
  // and similar aliases must never appear in the sitemap (canonical ≠ loc).
  const src = read("src/App.tsx");
  const aliases = new Set<string>();
  const re =
    /<Route\s+path="([^"]+)"\s+element=\{\s*<Navigate\s+to="([^"]+)"/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src)) !== null) {
    if (!m[1].includes(":")) aliases.add(m[1]);
  }
  return aliases;
}

function parseStaticRoutes(): string[] {
  const src = read("src/App.tsx");
  const aliases = parseNavigateAliasPaths();
  const re = /<Route\s+path="([^"]+)"/g;
  const paths = new Set<string>();
  let m: RegExpExecArray | null;
  while ((m = re.exec(src)) !== null) {
    const p = m[1];
    if (p.includes(":")) continue;
    if (EXCLUDE_PREFIXES.some((pre) => p === pre || p.startsWith(pre + "/"))) continue;
    if (STATIC_EXCLUDE.has(p)) continue;
    if (aliases.has(p)) continue;
    paths.add(p);
  }
  return [...paths];
}

/** YYYY-MM-DD only — reject runtime `new Date()` stamps and junk. */
function asIsoDate(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const d = value.trim().slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : undefined;
}

function maxIsoDate(...dates: Array<string | undefined>): string | undefined {
  const ok = dates.filter((d): d is string => Boolean(d));
  if (ok.length === 0) return undefined;
  return ok.sort().at(-1);
}

/** Real content dates from a head-data JSON file. */
function headDataLastmods(file: string): Map<string, string> {
  const out = new Map<string, string>();
  try {
    const data = JSON.parse(read(file)) as Record<
      string,
      { updatedAt?: string; lastReviewed?: string; dateModified?: string; datePublished?: string }
    >;
    for (const [path, row] of Object.entries(data)) {
      const d = maxIsoDate(
        asIsoDate(row?.updatedAt),
        asIsoDate(row?.lastReviewed),
        asIsoDate(row?.dateModified),
        asIsoDate(row?.datePublished),
      );
      if (path.startsWith("/") && d) out.set(path, d);
    }
  } catch {
    // Optional at bootstrap.
  }
  return out;
}

/** Real content dates from scripts/ai-head-data.json (updatedAt). */
function aiHeadLastmods(): Map<string, string> {
  return headDataLastmods("scripts/ai-head-data.json");
}

/**
 * Literal dateModified / lastReviewed / datePublished in page sources.
 * Skips `new Date()` (runtime "today" is not a real content date).
 */
function pageSourceLastmods(): Map<string, string> {
  const out = new Map<string, string>();
  const app = read("src/App.tsx");
  // path -> relative import inside lazy(() => import("..."))
  const routeFiles = new Map<string, string>();
  const lazyRe =
    /const\s+(\w+)\s*=\s*(?:lazy|lazyWithRetry)\(\s*\(\)\s*=>\s*import\(["']([^"']+)["']\)/g;
  const compToFile = new Map<string, string>();
  let m: RegExpExecArray | null;
  while ((m = lazyRe.exec(app)) !== null) {
    compToFile.set(m[1], m[2].replace(/^\.\//, "src/"));
  }
  const routeRe =
    /<Route\s+path="([^"]+)"\s+element=\{\s*(?:<GuideLayout[^>]*>)?\s*<(\w+)/g;
  while ((m = routeRe.exec(app)) !== null) {
    const file = compToFile.get(m[2]);
    if (file && !m[1].includes(":")) routeFiles.set(m[1], file.endsWith(".tsx") || file.endsWith(".ts") || file.endsWith(".jsx") ? file : file + ".tsx");
  }

  const dateRe =
    /\b(?:dateModified|lastReviewed|datePublished)\s*[:=]\s*["'](\d{4}-\d{2}-\d{2})["']/g;
  for (const [route, file] of routeFiles) {
    try {
      const body = read(file);
      if (/dateModified\s*:\s*new Date\(/.test(body)) {
        // Still allow lastReviewed / datePublished literals from the same file.
      }
      const found: string[] = [];
      let dm: RegExpExecArray | null;
      const re = new RegExp(dateRe.source, "g");
      while ((dm = re.exec(body)) !== null) found.push(dm[1]);
      const best = maxIsoDate(...found);
      if (best) out.set(route, best);
    } catch {
      // Missing file — skip.
    }
  }
  return out;
}

/**
 * Dates that dynamic templates render, which pageSourceLastmods cannot see
 * because those routes are not one file per URL.
 */
function contentLastmods(): Map<string, string> {
  const out = new Map<string, string>();
  const put = (path: string, date: string | undefined) => {
    if (date) out.set(path, maxIsoDate(out.get(path), date)!);
  };

  const faqSrc = read("src/data/faqArticles.ts");
  const faqFallback = asIsoDate(
    read("src/pages/FaqArticle.tsx").match(/lastReviewed=\{article\.lastReviewed \?\? "(\d{4}-\d{2}-\d{2})"\}/)?.[1],
  );
  for (const block of faqSrc.split(/\n {2}\{/)) {
    const slug = block.match(/\bslug:\s*['"]([a-z0-9-]+)['"]/)?.[1];
    if (!slug) continue;
    put(
      `/faq/${slug}`,
      asIsoDate(block.match(/\blastReviewed:\s*['"](\d{4}-\d{2}-\d{2})['"]/)?.[1]) || faqFallback,
    );
  }

  const libraryStatus = JSON.parse(read("src/data/libraryReviewStatus.json")) as Record<
    string,
    { reviewStatus?: string; lastReviewed?: string }
  >;
  const librarySitewide = asIsoDate(
    read("src/data/libraryReview.ts").match(/LIBRARY_SITEWIDE_REVIEW_DATE = "(\d{4}-\d{2}-\d{2})"/)?.[1],
  );
  for (const slug of libraryTopicSlugs()) {
    const entry = libraryStatus[slug];
    if (entry?.reviewStatus === "pending") continue;
    put(`/library/${slug}`, asIsoDate(entry?.lastReviewed) || librarySitewide);
  }

  const subpageDate = asIsoDate(
    read("src/pages/ConditionSubpagePage.tsx").match(/lastReviewed="(\d{4}-\d{2}-\d{2})"/)?.[1],
  );
  if (subpageDate) {
    for (const condition of conditionSubpageSlugs()) {
      for (const sub of ["symptoms", "treatment", "exercises", "diet"]) {
        put(`/conditions/${condition}/${sub}`, subpageDate);
      }
    }
  }

  const cityDate = asIsoDate(
    read("src/pages/CityArthritisPage.tsx").match(/const LAST_REVIEWED_ISO = "(\d{4}-\d{2}-\d{2})"/)?.[1],
  );
  if (cityDate) for (const city of citySlugs()) put(`/arthritis-support/${city}`, cityDate);

  const comparisonDate = asIsoDate(
    read("src/pages/ComparisonPage.tsx").match(/const LAST_REVIEWED_ISO = "(\d{4}-\d{2}-\d{2})"/)?.[1],
  );
  if (comparisonDate) {
    for (const path of extractAll(/"(\/guides\/[^"]+)"/g, read("src/data/comparison-routes.generated.ts"))) {
      put(path, comparisonDate);
    }
  }

  return out;
}

// ---------- 2. DYNAMIC ROUTES (regex over data files) ----------
function extractAll(re: RegExp, src: string, group = 1): string[] {
  const out: string[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(src)) !== null) out.push(m[group]);
  return out;
}

function dailyTipSlugs(): string[] {
  const src = read("src/data/dailyTips.ts");
  // first slug field per object
  const re = /\bslug:\s*"([^"]+)"/g;
  return extractAll(re, src);
}

// productIds() intentionally removed from the sitemap assembly — /product/{id}
// SKU shells (comp-1, ex-1, …) are thin affiliate templates, not visitor-job URLs.

function citySlugs(): string[] {
  const src = read("src/data/ukCities.ts");
  const re = /\{\s*slug:\s*"([^"]+)"/g;
  return extractAll(re, src);
}

// Only these four regional hubs exist as real pages (src/pages/regions/RegionHub.tsx).
// Deriving slugs from city `region` labels previously emitted redirecting URLs
// such as /regions/greater-manchester into the sitemap.
function regionSlugs(): string[] {
  return ["north-west", "midlands", "scotland", "wales"];
}

// Subpages consolidated into their parent (RETIRED_CONDITION_SUBPAGES in
// conditionSubpages.ts) redirect to the parent and must stay out of the
// sitemap and prerender routes.
function retiredConditionSubpagePaths(): Set<string> {
  const src = read("src/data/conditionSubpages.ts");
  const block = src.match(
    /export const RETIRED_CONDITION_SUBPAGES[^=]*= \{([\s\S]*?)\n\};/,
  )?.[1];
  const paths = new Set<string>();
  if (!block) return paths;
  for (const m of block.matchAll(/"([a-z0-9-]+)":\s*\[([^\]]+)\]/g)) {
    for (const s of extractAll(/"([a-z]+)"/g, m[2])) {
      paths.add(`/conditions/${m[1]}/${s}`);
    }
  }
  return paths;
}

// Unique /conditions/:slug/:subpage URLs that have written copy in
// conditionSubpages.ts. Do not invent combinations for remaining hub-only
// conditions (for example calcific-periarthritis) — those would be empty
// templates.
function conditionSubpageSlugs(): string[] {
  const src = read("src/data/conditionSubpages.ts");
  const start = src.indexOf("export const conditionSubpages");
  if (start < 0) return [];
  const nested = new Set(["symptoms", "treatment", "exercises", "diet"]);
  return extractAll(/^\s{2}"?([a-z0-9-]+)"?:\s*\{/gm, src.slice(start)).filter(
    (slug) => !nested.has(slug),
  );
}

// Unique FAQ articles at /faq/:slug (src/data/faqArticles.ts).
function faqArticleSlugs(): string[] {
  const src = read("src/data/faqArticles.ts");
  return [...new Set(extractAll(/\bslug:\s*['"]([^'"]+)['"]/g, src))];
}

// Unique library topics at /library/:slug (src/data/healthTopics.ts).
// Deduped — the source file has one repeated slug.
function libraryTopicSlugs(): string[] {
  const src = read("src/data/healthTopics.ts");
  return [...new Set(extractAll(/"slug":\s*"([^"]+)"/g, src))];
}

function exerciseJointSlugs(): string[] {
  const src = read("src/data/exerciseJointMatrix.ts");
  const exMatch = src.match(/const exercises\s*=\s*\[([^\]]+)\]/);
  const jtMatch = src.match(/const joints\s*=\s*\[([^\]]+)\]/);
  if (!exMatch || !jtMatch) return [];
  const list = (s: string) =>
    extractAll(/"([^"]+)"/g, s).filter(Boolean);
  const exercises = list(exMatch[1]);
  const joints = list(jtMatch[1]);
  const slugs: string[] = [];
  // Route slugs are `<exercise>-for-<joint>-arthritis` (see exerciseJointMatrix.ts).
  // Emitting the shorter `<exercise>-for-<joint>` form put 48 URLs in the sitemap
  // that resolve to /404 — Google reported them as soft 404s.
  for (const e of exercises) for (const j of joints) slugs.push(`${e}-for-${j}-arthritis`);
  return slugs;
}

function cityServiceSlugs(): string[] {
  const src = read("src/data/city-services.ts");
  const block = src.match(/CITY_SERVICE_SLUGS[^=]*=\s*\[([\s\S]*?)\]/)?.[1] ?? "";
  return extractAll(/"([^"]+)"/g, block);
}

function cityServiceServices(): string[] {
  const src = read("src/data/city-services.ts");
  const block = src.match(/export const services\s*=\s*\[([\s\S]*?)\]/)?.[1] ?? "";
  return extractAll(/"([^"]+)"/g, block);
}

function exerciseConditionJoints(): string[] {
  const src = read("src/data/exerciseConditionRecommendations.ts");
  const block = src.match(/export const jointSlugs[^=]*=\s*\[([\s\S]*?)\]/)?.[1] ?? "";
  return extractAll(/"([^"]+)"/g, block);
}

function exerciseConditionSlugs(): string[] {
  const src = read("src/data/exerciseConditionRecommendations.ts");
  return extractAll(/^\s{4}slug:\s*"([^"]+)"/gm, src);
}

// ---------- 3. LOCAL JSON: blog articles ----------
function blogRedirectSlugs(): Set<string> {
  const redirectSrc = read("src/data/blogRedirects.ts");
  return new Set(
    [...redirectSrc.matchAll(/"([^"]+)"\s*:\s*"[^"]+"/g)].map((m) => m[1]),
  );
}

/**
 * Per-URL lastmod from the previous committed public/sitemap.xml, read
 * before this run overwrites it. Used as a floor (see header policy): a
 * published date must not regress when a shallow build cannot see history.
 * Guard: if >90% of prior dates are identical, that sitemap was itself
 * flattened by a history-less build — ignore it rather than perpetuate it.
 */
function previousSitemapLastmods(): Map<string, string> {
  const lastmods = new Map<string, string>();
  try {
    const xml = read("public/sitemap.xml");
    for (const match of xml.matchAll(/<url>\s*<loc>https?:\/\/[^/<]+(\/[^<]*)<\/loc>\s*<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/g)) {
      lastmods.set(match[1], match[2]);
    }
  } catch {
    // No previous sitemap (bootstrap): content/git dates only.
    return lastmods;
  }
  if (lastmods.size > 0) {
    const counts = new Map<string, number>();
    for (const d of lastmods.values()) counts.set(d, (counts.get(d) ?? 0) + 1);
    const commonest = Math.max(...counts.values());
    if (commonest / lastmods.size > 0.9) {
      console.warn(
        `[sitemap] previous sitemap lastmod looks flattened (${commonest}/${lastmods.size} identical); ignoring it as a floor`,
      );
      return new Map();
    }
  }
  return lastmods;
}

function previousBlogLastmods(): Map<string, string> {
  const lastmods = new Map<string, string>();
  for (const [path, date] of previousSitemapLastmods()) {
    const slug = path.match(/^\/blog\/([^/]+)$/)?.[1];
    if (slug) lastmods.set(slug, date);
  }
  return lastmods;
}

/** Every published guide from the single catalog (src/content/blog/posts → catalog.generated.json). */
function staticCatalogBlogPosts(): BlogPostEntry[] {
  try {
    return readBlogCatalog()
      .filter((r) => r.slug && BLOG_SLUG_PATTERN.test(r.slug))
      .map((r) => ({
        slug: r.slug,
        lastmod: blogContentLastmod(r, CONTENT_MODIFICATIONS[`/blog/${r.slug}`]?.modified),
        category: r.category,
      }));
  } catch {
    // Catalog is optional at bootstrap.
    return [];
  }
}

function unionBlogPosts(primary: BlogPostEntry[], extra: BlogPostEntry[]): BlogPostEntry[] {
  const map = new Map<string, BlogPostEntry>();
  for (const p of primary) map.set(p.slug, p);
  for (const p of extra) {
    const cur = map.get(p.slug);
    map.set(p.slug, cur ? { ...cur, lastmod: p.lastmod || cur.lastmod, category: p.category || cur.category } : p);
  }
  return [...map.values()];
}

function checkedInBlogSlugs(): string[] {
  let slugs: unknown;
  try {
    slugs = JSON.parse(read("src/data/blog-slugs.generated.json"));
  } catch {
    slugs = [];
  }
  const redirects = blogRedirectSlugs();
  return (Array.isArray(slugs) ? slugs : [])
    .filter(
      (slug): slug is string =>
        typeof slug === "string" &&
        BLOG_SLUG_PATTERN.test(slug) &&
        !redirects.has(slug),
    );
}

function checkedInBlogPosts(): BlogPostEntry[] {
  const slugs = checkedInBlogSlugs();
  const allowed = new Set(slugs);
  const fromSitemap: BlogPostEntry[] = [];
  try {
    const xml = read("public/sitemap.xml");
    for (const match of xml.matchAll(/<url>\s*<loc>https?:\/\/[^/]+\/blog\/([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>[\s\S]*?<\/url>/g)) {
      if (allowed.has(match[1])) {
        fromSitemap.push({ slug: match[1], lastmod: match[2] });
      }
    }
  } catch {
    // Fall through to the generated slug snapshot below.
  }
  if (fromSitemap.length === slugs.length) return fromSitemap;
  const lastmods = previousBlogLastmods();
  return slugs.map((slug) => ({ slug, lastmod: lastmods.get(slug) }));
}

function previousBlogCategoryPaths(): string[] {
  try {
    const xml = read("public/sitemap.xml");
    const validPaths = new Set(
      BLOG_CATEGORY_KEYS.map((key) => `/blog/category/${key}`),
    );
    return [
      ...new Set(
        [...xml.matchAll(/<loc>https?:\/\/[^/]+(\/blog\/category\/[^<]+)<\/loc>/g)].map(
          (match) => match[1],
        ),
      ),
    ].filter((path) => validPaths.has(path));
  } catch {
    return [];
  }
}

function checkedInBlogFallback(reason: string): BlogInventory {
  const posts = unionBlogPosts(checkedInBlogPosts(), staticCatalogBlogPosts());
  if (posts.length === 0) {
    throw new Error(
      `[sitemap] ${reason}; no checked-in blog inventory is available, so the build cannot continue safely.`,
    );
  }
  console.warn(
    `[sitemap] ${reason}; preserving ${posts.length} checked-in canonical blog routes.`,
  );
  return { posts, source: "checked-in-fallback" };
}

async function blogPosts(): Promise<BlogInventory> {
  const redirects = blogRedirectSlugs();
  const posts = staticCatalogBlogPosts().filter((p) => !redirects.has(p.slug));
  if (posts.length === 0) {
    return checkedInBlogFallback("blog catalog produced no posts");
  }
  return { posts, source: "local-json" };
}

// ---------- 4. ASSEMBLE ----------
function build(entries: SitemapEntry[]): string {
  const seen = new Set<string>();
  const unique = entries.filter((e) => {
    if (seen.has(e.path)) return false;
    seen.add(e.path);
    return true;
  });
  // W3C lastmod when a real date is known; omitted when unknown — never
  // the build date. Google ignores priority/changefreq.
  const urls = unique.map((e) => {
    if (e.lastmod && !/^\d{4}-\d{2}-\d{2}$/.test(e.lastmod)) {
      throw new Error(`[sitemap] invalid lastmod for ${e.path}: ${e.lastmod}`);
    }
    return [
      "  <url>",
      `    <loc>${BASE_URL}${e.path}</loc>`,
      ...(e.lastmod ? [`    <lastmod>${e.lastmod}</lastmod>`] : []),
      "  </url>",
    ].join("\n");
  });
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
    "",
  ].join("\n");
}

async function main() {
  const entries: SitemapEntry[] = [];
  const aiDates = aiHeadLastmods();
  // Hub guides store updatedAt in a separate file. Same rule: real dates only.
  const hubDates = headDataLastmods("scripts/hub-guide-head-data.json");
  const pageDates = pageSourceLastmods();
  const contentDates = contentLastmods();
  const gitDates = gitFileDates();
  const priorLastmods = previousSitemapLastmods();
  const routeFiles = staticRouteFiles();
  // Other generated head-data files, read with the same real-dates-only rule.
  const extraHeadDates = ["scripts/condition-head-data.json", "scripts/library-head-data.json",
    "scripts/editorial-head-data.json"].map(headDataLastmods);

  function lastmodFor(
    path: string,
    extra?: string,
    options?: { ignoreGit?: boolean },
  ): string | undefined {
    const file = sourceFileFor(path, routeFiles);
    // A shared source file (a data table or a page template) is re-dated by
    // every commit that touches it, so its git date is not evidence that this
    // particular page changed. Callers that have a real content date pass
    // ignoreGit and keep lastmod on the content, not the commit.
    const git = options?.ignoreGit ? undefined : file ? asIsoDate(gitDates.get(file)) : undefined;
    const review = (reviewRecordFor(path) as { lastReviewed?: string } | null)?.lastReviewed;
    // Newest evidenced date wins; the previously published date is a floor
    // so a shallow build cannot move lastmod backwards or flatten it.
    // Undefined (no real date anywhere) omits <lastmod> — never the build date.
    return maxIsoDate(
      git,
      extra,
      asIsoDate(CONTENT_MODIFICATIONS[path]?.modified),
      aiDates.get(path),
      hubDates.get(path),
      pageDates.get(path),
      contentDates.get(path),
      review,
      priorLastmods.get(path),
      ...extraHeadDates.map((m) => m.get(path)),
    );
  }

  // A standalone, directly served resource is not declared in the SPA router.
  // Indexing metadata changed on this date; this is not a clinical-review date.
  entries.push({ path: "/resources/knee-joint-map.html", lastmod: "2026-11-17" });
  const cardiacBooklet = JSON.parse(read("src/data/cardiacBookletRelease.json")) as { path: string; pdfPath: string };
  if (!existsSync(resolve(`public${cardiacBooklet.pdfPath}`))) throw new Error("Cardiac rehab booklet PDF missing");
  for (const path of [cardiacBooklet.path, cardiacBooklet.pdfPath]) entries.push({ path, lastmod: "2026-12-10" });
  // Every downloadable PDF guide in public/downloads (linked from the
  // Resource Centre). Bing flagged PDFs as "important pages missing in
  // sitemaps" on 14 Dec 2026 when only two were listed; scanning the
  // directory means new guides are advertised automatically and cannot
  // drift out of the sitemap. lastmod is each file's genuine last-change
  // date in git history (omitted when history is unavailable, e.g. a
  // shallow hosting build — the prior-sitemap floor then applies).
  // Same directory scan for the other published PDF folders: the four
  // /resources/*.pdf guides and the /magazine/*.pdf issue were missing from
  // the sitemap (full website check item 6, 14 Dec 2026).
  for (const dir of ["downloads", "resources", "magazine"]) {
    for (const file of readdirSync(resolve(`public/${dir}`)).sort()) {
      if (!file.endsWith(".pdf")) continue;
      const lastmod = gitDates.get(`public/${dir}/${file}`);
      entries.push({ path: `/${dir}/${file}`, ...(lastmod ? { lastmod } : {}) });
    }
  }
  for (const p of parseStaticRoutes()) {
    const lastmod = lastmodFor(p);
    entries.push({ path: p, ...(lastmod ? { lastmod } : {}) });
  }

  for (const slug of [...dailyTipSlugs(), "overview", "daily-living", "health-tips"]) {
    const path = `/daily-tips/${slug}`;
    const lastmod = lastmodFor(path);
    entries.push({ path, ...(lastmod ? { lastmod } : {}) });
  }
  // Affiliate /product/{id} SKU shells (comp-1, ex-1, …) are thin templates —
  // keep the routes live for shop links, but do not spend crawl budget on them.
  // City hubs (/arthritis-support/{city}) — unique national-charity landings.
  for (const c of citySlugs()) {
    const path = `/arthritis-support/${c}`;
    const lastmod = lastmodFor(path);
    entries.push({ path, ...(lastmod ? { lastmod } : {}) });
  }
  for (const r of regionSlugs()) {
    const path = `/regions/${r}`;
    const lastmod = lastmodFor(path);
    entries.push({ path, ...(lastmod ? { lastmod } : {}) });
  }

  for (const s of exerciseJointSlugs()) {
    const path = `/exercises/${s}`;
    const lastmod = lastmodFor(path);
    entries.push({ path, ...(lastmod ? { lastmod } : {}) });
  }

  // City×service and exercise×condition matrices stay live for visitors
  // but are templated combinations; GSC 24 Dec 2026 showed city/discovered
  // and crawled-not-indexed bloat, so they are no longer advertised in the
  // sitemap. City hubs and exercise hubs remain listed and internally link
  // onward. (Helpers retained for prerender/route inventories.)
  void cityServiceSlugs; void cityServiceServices;
  void exerciseConditionJoints; void exerciseConditionSlugs;

  // Condition sub-pages have unique written content (src/data/conditionSubpages.ts).
  // City×condition matrix URLs still 301 to their hub and stay out of the
  // sitemap; city×service and exercise×condition pages are listed above.
  // Foot/ankle hub lands via App.tsx + conditionSubpages when PR #70 merges;
  // do not invent that URL while the route is absent from this branch.
  const SUBPAGES = ["symptoms", "treatment", "exercises", "diet"];
  const retiredSubpages = retiredConditionSubpagePaths();
  for (const c of conditionSubpageSlugs())
    for (const s of SUBPAGES) {
      const path = `/conditions/${c}/${s}`;
      if (retiredSubpages.has(path)) continue;
      const lastmod = lastmodFor(path);
      entries.push({ path, ...(lastmod ? { lastmod } : {}) });
    }

  // Unique FAQ + library articles. These ship with written copy but were
  // previously omitted because parseStaticRoutes() skips /faq/:slug and
  // /library/:slug. Do not add /expert/:slug or /stories/:slug — those
  // arrays are empty placeholders.
  for (const slug of faqArticleSlugs()) {
    const path = `/faq/${slug}`;
    const lastmod = lastmodFor(path);
    entries.push({ path, ...(lastmod ? { lastmod } : {}) });
  }
  for (const slug of libraryTopicSlugs()) {
    const path = `/library/${slug}`;
    // Library topics live in one shared data file, so take lastmod from the
    // recorded review date (and the previous sitemap floor), never the commit.
    const lastmod = lastmodFor(path, undefined, { ignoreGit: true });
    entries.push({ path, ...(lastmod ? { lastmod } : {}) });
  }

  const blogInventory = await blogPosts();
  const posts = blogInventory.posts;
  const cats = new Set<string>();
  const catLastmod = new Map<string, string>();
  let newestPost: string | undefined;
  for (const p of posts) {
    const postDate = asIsoDate(p.lastmod);
    // The post's own recorded date, never git history. A squash merge re-dates
    // every file it carries, and the previous-sitemap floor then locks that
    // merge date in place, so neither is an honest source for a blog lastmod.
    const blogLastmod = postDate;
    entries.push({ path: `/blog/${p.slug}`, ...(blogLastmod ? { lastmod: blogLastmod } : {}) });
    newestPost = maxIsoDate(newestPost, postDate);
    if (p.category) {
      const category = canonicalBlogCategoryKey(p.category);
      if (category) {
        cats.add(category);
        const prev = catLastmod.get(category);
        const next = maxIsoDate(prev, postDate);
        if (next) catLastmod.set(category, next);
      }
    }
  }
  // Category indexes change when a post in that category changes. Use the
  // newest real post date (or a head-data updatedAt), never "today".
  // Category archives are deliberate noindex,follow (BlogCategory) —
  // useful navigation, duplicate listing content. Not advertised.
  void cats; void catLastmod;
  // Blog index and archive list those same posts.
  if (newestPost) {
    for (const path of ["/blog"]) {
      const entry = entries.find((e) => e.path === path);
      if (entry) entry.lastmod = maxIsoDate(entry.lastmod, newestPost);
    }
  }
  // A checked-in fallback may contain retired or empty category URLs.
  // Only categories backed by the current published post inventory are indexable.

  // Programmatic SEO: glossary, comparison guides, city hubs & pet articles.
  // These come from generated data files so the sitemap stays in sync.
  // Only glossary terms that have a written definition in glossary-content.ts are
  // listed. The remaining routes still render (with noindex) but showed a
  // placeholder, which Google reported as soft 404s.
  const glossaryContentSrc = read("src/data/glossary-content.ts");
  const writtenTerms = new Set(extractAll(/^\s{2}"?([a-z0-9-]+)"?:\s*\{/gm, glossaryContentSrc));
  const glossarySrc = read("src/data/glossary-routes.generated.ts");
  const push = (path: string, extraLastmod?: string) => {
    const lastmod = lastmodFor(path, extraLastmod);
    entries.push({ path, ...(lastmod ? { lastmod } : {}) });
  };

  for (const p of extractAll(/"(\/glossary(?:\/[^"]+)?)"/g, glossarySrc)) {
    if (p !== "/glossary" && !writtenTerms.has(p.replace("/glossary/", ""))) continue;
    push(p);
  }

  const comparisonSrc = read("src/data/comparison-routes.generated.ts");
  for (const p of extractAll(/"(\/guides\/[^"]+)"/g, comparisonSrc)) push(p);

  // Alias city hubs (stockport, stirling, …) 301 away and are filtered via
  // exactRedirectPathSet() below — only real ukCities slugs are listed above.
  const petsSrc = read("src/data/pets-arthritis.generated.ts");
  push("/pets");
  for (const s of extractAll(/"slug":\s*"([^"]+)"/g, petsSrc)) push(`/pets/${s}`);

  // Trust & partnerships hubs.
  push("/trust");
  push("/corporate-partnerships");
  push("/trusted-local-services");
  push("/clinical-governance");
  push("/evidence-register");
  push("/corrections-policy");

  // Author & reviewer bio pages (E-E-A-T signals for AEO/GEO).
  push("/authors");
  push("/reviewers");
  const authorsSrc = read("src/data/medical-authors.json");
  const authors = JSON.parse(authorsSrc) as Record<string, { slug: string; kind: "author" | "reviewer"; credential?: string }>;
  for (const rec of Object.values(authors)) {
    const prefix = rec.kind === "reviewer" ? "reviewers" : "authors";
    push(`/${prefix}/${rec.slug}`);
  }

  // Final safety net: never ship empty locale stubs. Keep real city hubs.
  // City×condition paths are never pushed into entries (they 301 to the hub).
  const EXCLUDE_FROM_SITEMAP = [
    /^\/(es|fr|de|pt)(\/|$)/,
    /^\/arthritis-support\/[^/]+\/[^/]+/,
    /^\/blog\/category\//,
    /^\/blog\/archive$/,
    /^\/uk\/[^/]+\/[^/]+$/,
    /^\/exercises\/[^/]+\/for\/[^/]+$/,
    /[?&]_r=/,
  ];
  const redirectSources = exactRedirectPathSet();
  // Thin, pending-review archive posts stay reachable but are noindex,follow.
  const blogNoindex = new Set<string>(
    (JSON.parse(read("src/data/blog-noindex.json")) as string[]).map((slug) => `/blog/${slug}`),
  );
  // Duplicate keyword-variant routes (noindex,follow; see inject-canonicals).
  const routeNoindex = new Set<string>(JSON.parse(read("src/data/route-noindex.json")) as string[]);
  const cleaned = entries.filter(
    (e) =>
      !routeNoindex.has(e.path) &&
      !EXCLUDE_FROM_SITEMAP.some((re) => re.test(e.path)) &&
      !redirectSources.has(e.path) &&
      !blogNoindex.has(e.path),
  );

  // Floor every entry (including hard-coded resource dates) at its
  // previously published lastmod; leave genuinely unknown dates unset so
  // build() omits <lastmod> instead of stamping the build date.
  for (const entry of cleaned) {
    entry.lastmod = maxIsoDate(entry.lastmod, priorLastmods.get(entry.path));
  }

  const xml = build(cleaned);
  writeFileSync(resolve("public/sitemap.xml"), xml);
  console.log(
    `[sitemap] wrote ${cleaned.length} entries (dropped ${entries.length - cleaned.length} locale/redirect URLs) -> public/sitemap.xml`,
  );

  // Honest index (no fake locale sitemaps). lastmod = newest URL date.
  // Only sitemap.xml + sitemap-images.xml are advertised here, deliberately:
  // sitemap-articles.xml is a strict subset of sitemap.xml, kept on disk for
  // image-metadata checks, and generate-article-sitemap.mjs strips it from
  // this index so its URLs are not double-counted. Do not re-add it.
  const newest = cleaned
    .map((e) => e.lastmod)
    .filter((d): d is string => Boolean(d))
    .sort()
    .at(-1);
  const indexXml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<!-- Locale sitemaps removed: /es, /fr, /de and /pt were empty stubs that`,
    `     served the English page and were being indexed as duplicates. -->`,
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    `  <sitemap>`,
    `    <loc>${BASE_URL}/sitemap.xml</loc>`,
    ...(newest ? [`    <lastmod>${newest}</lastmod>`] : []),
    `  </sitemap>`,
    `  <sitemap><loc>${BASE_URL}/sitemap-images.xml</loc>${newest ? `<lastmod>${newest}</lastmod>` : ""}</sitemap>`,
    `</sitemapindex>`,
    "",
  ].join("\n");
  writeFileSync(resolve("public/sitemap-index.xml"), indexXml);
  console.log(`[sitemap] wrote public/sitemap-index.xml` + (newest ? ` (lastmod ${newest})` : ""));

  // Also emit a slug list for the prerender pipeline. Sorted newest-first by
  // lastmod so `PRERENDER_LIMIT` can trim to the freshest N without missing
  // recently-published posts. Consumed by scripts/prerender-routes.mjs.
  const slugList =
    blogInventory.source === "checked-in-fallback"
      ? checkedInBlogSlugs()
      : [...posts]
          .sort((a, b) => (b.lastmod ?? "").localeCompare(a.lastmod ?? ""))
          .map((p) => p.slug);
  writeFileSync(
    resolve("src/data/blog-slugs.generated.json"),
    JSON.stringify(slugList, null, 2) + "\n",
  );
  console.log(`[sitemap] wrote ${slugList.length} slugs -> src/data/blog-slugs.generated.json`);

  // Also emit every non-blog path this run discovered (deduplicated) — the
  // combinatorial city/condition/exercise/glossary/comparison/pet families
  // above previously had no prerender coverage at all, since prerender-routes.mjs
  // only knew about a small hand-curated list plus blog posts. Excludes
  // /blog/* (already covered by blogSlugList above) to avoid duplicating a
  // large array across two generated files.
  // City hubs get unique static HTML from write-city-hub-html.mjs — keep them
  // out of the Chromium prerender list (faster CI; avoids duplicate work).
  // Noindexed route variants stay prerendered (noindex,follow static HTML)
  // even though they are no longer listed in the sitemap.
  const prerenderable = [
    ...cleaned,
    ...entries.filter(
      (e) =>
        routeNoindex.has(e.path) ||
        e.path.startsWith("/blog/category/") ||
        e.path === "/blog/archive" ||
        /^\/uk\/[^/]+\/[^/]+$/.test(e.path) ||
        /^\/exercises\/[^/]+\/for\/[^/]+$/.test(e.path),
    ),
    // Category/matrix entries are no longer pushed above; synthesise their
    // prerender paths so they still serve real HTML (noindex where set).
    ...[...cats].map((cat) => ({ path: `/blog/category/${cat}` })),
    { path: "/blog/archive" },
    ...cityServiceSlugs().flatMap((city) =>
      cityServiceServices().map((service) => ({ path: `/uk/${city}/${service}` })),
    ),
    ...exerciseConditionJoints().flatMap((joint) =>
      exerciseConditionSlugs().map((cond) => ({ path: `/exercises/${joint}/for/${cond}` })),
    ),
  ];
  const otherPaths = [...new Set(prerenderable.map((e) => e.path))].filter(
    (p) =>
      !p.endsWith(".html") &&
      // Standalone binary downloads (PDFs) are served as-is; there is no HTML
      // to prerender, and snapshotting one collides with the copied file.
      !p.endsWith(".pdf") &&
      (!p.startsWith("/blog/") || p.startsWith("/blog/category/")) &&
      !/^\/arthritis-support\/[^/]+$/.test(p),
  );
  writeFileSync(
    resolve("src/data/prerender-routes.generated.json"),
    JSON.stringify(otherPaths, null, 2) + "\n",
  );
  console.log(`[sitemap] wrote ${otherPaths.length} routes -> src/data/prerender-routes.generated.json`);
}

const isDirectRun =
  (import.meta as ImportMeta & { main?: boolean }).main === true ||
  (typeof process !== "undefined" &&
    Boolean(process.argv[1]?.includes("generate-sitemap")));

if (isDirectRun) {
  main().catch((e) => {
    console.error("[sitemap] failed:", e);
    process.exit(1);
  });
}
