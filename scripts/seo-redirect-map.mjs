/**
 * Single source of exact-path SEO redirects (host redirects) for adapters:
 *   - public/_redirects          (Netlify / static hosts)
 *   - scripts/write-redirect-html.mjs  (static HTML for Lovable SPA hosts)
 *   - src/lib/seoRedirects.ts    (client Navigate; kept in sync by tests)
 *
 * Pattern / splat rules (locale prefixes, city×condition) stay in
 * public/_redirects + SeoRedirectGate. This module only lists finite
 * exact URLs we can drop as real files so a host that ignores _redirects
 * still serves a noindex + canonical document (with an instant JS
 * redirect for browsers) instead of the homepage SPA shell.
 * No meta-refresh is emitted: search engines flag it, and the real 301
 * lives in public/_redirects for hosts that honour it.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export const SITE = "https://livingwitharthritis.org.uk";

const read = (p) => readFileSync(resolve(p), "utf8");

function parseQuotedPairs(src) {
  return [...src.matchAll(/(?:["']([^"']+)["']|([A-Za-z0-9_-]+))\s*:\s*["']([^"']+)["']/g)].map(
    (m) => [m[1] || m[2], m[3]],
  );
}

function parseQuotedList(src) {
  return [...src.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
}

function block(src, exportName) {
  const re = new RegExp(`export const ${exportName}[\\s\\S]*?};`);
  return src.match(re)?.[0] ?? "";
}

const seoSrc = read("src/lib/seoRedirects.ts");
const blogSrc = read("src/data/blogRedirects.ts");
const citiesSrc = read("src/data/ukCities.ts");

export const EXACT_SEO_REDIRECTS = Object.fromEntries(
  parseQuotedPairs(block(seoSrc, "EXACT_SEO_REDIRECTS")),
);

export const CITY_HUB_ALIASES = Object.fromEntries(
  parseQuotedPairs(block(seoSrc, "CITY_HUB_ALIASES")),
);

export const BLOG_SLUG_REDIRECTS = Object.fromEntries(
  parseQuotedPairs(blogSrc),
);

export const CITY_HUBS = [
  ...citiesSrc.matchAll(
    /\{\s*slug:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*region:\s*"([^"]+)",[\s\S]*?description:\s*"([^"]+)"/g,
  ),
].map((m) => ({ slug: m[1], name: m[2], region: m[3], description: m[4] }));

export const CITY_SLUGS = new Set(CITY_HUBS.map((c) => c.slug));

// City×service matrix (src/data/city-services.ts): which cities have service
// sections and which four topics each one covers.
const EXERCISE_CONDITION_MERGES = JSON.parse(read("src/data/exerciseConditionMerges.json"));
const CITY_SERVICES_SRC = read("src/data/city-services.ts");
const CITY_SERVICE_CITIES = [
  ...(CITY_SERVICES_SRC.match(/CITY_SERVICE_SLUGS[^=]*=\s*\[([\s\S]*?)\]/)?.[1] ?? "").matchAll(/"([^"]+)"/g),
].map((m) => m[1]);
const CITY_SERVICE_TOPICS = [
  ...(CITY_SERVICES_SRC.match(/export const services\s*=\s*\[([\s\S]*?)\]/)?.[1] ?? "").matchAll(/"([^"]+)"/g),
].map((m) => m[1]);

const CONDITION_SLUGS = [
  ...read("src/data/arthritisConditions.ts").matchAll(/^\s*slug:\s*"([a-z0-9-]+)"/gm),
].map((m) => m[1]);

const EXERCISE_TYPES = new Set(
  parseQuotedList(
    seoSrc.match(/const EXERCISE_TYPES = new Set\(\[([\s\S]*?)\]\)/)?.[1] ?? "",
  ),
);
const EXERCISE_JOINTS = new Set(
  parseQuotedList(
    seoSrc.match(/const EXERCISE_JOINTS = new Set\(\[([\s\S]*?)\]\)/)?.[1] ?? "",
  ),
);


const CANONICAL_PREFIX_ORDER = ["guides", "conditions", "exercises", "faq", "library", "supplements"];

/**
 * /blog/{slug} typo prefixes: when the slug is not a published blog post but
 * exists as a /guides, /conditions, /exercises (or similar) page, 301 to that
 * canonical URL so Lovable cannot serve the homepage shell.
 */
export function wrongPrefixBlogRedirects() {
  const live = new Set();
  try {
    const routes = JSON.parse(read("src/data/prerender-routes.generated.json"));
    if (Array.isArray(routes)) {
      for (const path of routes) {
        if (typeof path === "string") live.add(normalizePath(path));
      }
    }
  } catch {
    /* prerender list may be absent on first bootstrap */
  }
  try {
    const blogSlugs = JSON.parse(read("src/data/blog-slugs.generated.json"));
    if (Array.isArray(blogSlugs)) {
      for (const slug of blogSlugs) {
        if (typeof slug === "string" && slug.length > 2) live.add(`/blog/${slug}`);
      }
    }
  } catch {
    /* generated list may be absent on first bootstrap */
  }
  const redirectSources = new Set(Object.keys(EXACT_SEO_REDIRECTS).map((path) => normalizePath(path)));
  const resolveTo = (path) => {
    const seen = new Set();
    let current = normalizePath(path);
    while (EXACT_SEO_REDIRECTS[current] && !seen.has(current)) {
      seen.add(current);
      current = normalizePath(EXACT_SEO_REDIRECTS[current]);
    }
    return current;
  };
  const bySlug = new Map();
  for (const path of live) {
    const match = path.match(/^\/(guides|conditions|exercises|faq|library|supplements)\/([^/]+)$/);
    if (!match) continue;
    if (redirectSources.has(path)) continue;
    const rank = CANONICAL_PREFIX_ORDER.indexOf(match[1]);
    const prev = bySlug.get(match[2]);
    if (prev == null || rank < prev.rank) bySlug.set(match[2], { to: path, rank });
  }
  const pairs = [];
  for (const [slug, { to }] of bySlug) {
    const from = `/blog/${slug}`;
    const dest = resolveTo(to);
    if (!live.has(from) && from !== dest && !redirectSources.has(from)) pairs.push({ from, to: dest });
  }
  return pairs;
}

/** Finite exact-path redirects. First `from` wins. */
export function exactRedirects() {
  const pairs = [];
  const seen = new Set();
  const add = (from, to) => {
    const f = normalizePath(from);
    const t = normalizePath(to);
    if (!f || !t || f === t || seen.has(f)) return;
    seen.add(f);
    pairs.push({ from: f, to: t });
  };

  for (const [from, to] of Object.entries(EXACT_SEO_REDIRECTS)) add(from, to);

  for (const [slug, dest] of Object.entries(BLOG_SLUG_REDIRECTS)) {
    add(`/blog/${slug}`, `/blog/${dest}`);
  }

  // Bare legacy slugs (missing /blog/ prefix) → renamed article in one hop.
  // Without a stub these soft-404 as the homepage shell on Lovable, which
  // ignores _redirects. First-wins add() above protects any collision with
  // an exact entry; verified zero collisions with live routes/published
  // slugs (legacy keys are by definition unpublished).
  for (const [slug, dest] of Object.entries(BLOG_SLUG_REDIRECTS)) {
    add(`/${slug}`, `/blog/${dest}`);
  }

  for (const [alias, city] of Object.entries(CITY_HUB_ALIASES)) {
    add(`/arthritis-support/${alias}`, `/arthritis-support/${city}`);
  }

  // Finite city×condition stubs so Lovable SPA
  // fallback cannot serve homepage OG on those GSC doorways.
  for (const city of CITY_SLUGS) {
    for (const condition of CONDITION_SLUGS) {
      add(`/arthritis-support/${city}/${condition}`, `/arthritis-support/${city}`);
    }
  }

  // City×service matrix merged into the city hubs (29 Dec 2026). Google had
  // crawled all 99 of the 104 /uk/:city/:service pages and indexed none, so
  // each city's four service sections now render on its /arthritis-support
  // hub and every old address 301s there in one hop. The 16 Dec 2026 note
  // that these were indexable is superseded by Maxwell's 29 Dec instruction
  // to strengthen or merge pages Google will not index.
  for (const city of CITY_SERVICE_CITIES) {
    for (const service of CITY_SERVICE_TOPICS) {
      add(`/uk/${city}/${service}`, `/arthritis-support/${city}`);
    }
  }

  for (const lang of ["es", "fr", "de", "pt"]) add(`/${lang}/404`, "/");
  // Retired translated stubs (14 Dec 2026): static redirect documents so
  // hosts ignoring _redirects still send readers/crawlers to English.
  for (const lang of ["es", "fr", "de", "pt"]) {
    add(`/${lang}`, "/");
    add(`/${lang}/conditions/osteoarthritis`, "/conditions/osteoarthritis");
  }

  for (const type of EXERCISE_TYPES) {
    for (const joint of EXERCISE_JOINTS) {
      add(`/exercises/${type}-for-${joint}`, `/exercises/${type}-for-${joint}-arthritis`);
    }
  }

  // Finite bare-joint stubs (/exercises/:joint). Destinations mirror
  // JOINT_EXERCISE_HUB in seoRedirects.ts.
  const JOINT_EXERCISE_HUB = {
    neck: "/exercises/neck-arthritis-exercises",
    ankle: "/exercises/ankle-arthritis-exercises",
    knee: "/guides/knee-exercises-for-osteoarthritis",
    hip: "/conditions/hip-arthritis",
    shoulder: "/conditions/shoulder-arthritis",
    hand: "/conditions/hand-arthritis",
    back: "/exercises",
  };
  // /exercises/:joint/for/:condition pages are real indexable content
  // (16 Dec 2026); only the bare joint stubs stay redirected.
  for (const [joint, hub] of Object.entries(JOINT_EXERCISE_HUB)) {
    add(`/exercises/${joint}`, hub);
  }

  // Exercise×condition pages merged into their joint's keeper page
  // (30 Dec 2026): Google crawled 92 of the 96 and indexed four, so the
  // unindexed combinations 301 to the keeper that now carries their
  // condition-specific notes, and the four indexed pages stay live.
  for (const [joint, merge] of Object.entries(EXERCISE_CONDITION_MERGES.joints)) {
    for (const condition of merge.merged) {
      add(`/exercises/${joint}/for/${condition}`, merge.keeper);
    }
  }

  // Locale glossary pages duplicate the English term (policy since 24 Dec
  // 2026: no translated glossary is advertised). These are the ones Google
  // still reports as crawled-not-indexed (GSC 25 Dec 2026 export); they 301
  // to the English term, or to the glossary index where no English term
  // exists. The set is listed rather than generated from every glossary term
  // because vercel.json is capped at 2,048 redirects and the full
  // term x locale matrix would add 176 rules.
  for (const [from, to] of [
    ["/fr/glossary/enthesitis", "/glossary/enthesitis"],
    ["/de/glossary/musculoskeletal", "/glossary/musculoskeletal"],
    ["/pt/glossary/dass-score", "/glossary/dass-score"],
    ["/de/glossary/seronegative", "/glossary/seronegative"],
    ["/pt/glossary/ankylosis", "/glossary/ankylosis"],
    ["/es/glossary/musculoskeletal", "/glossary/musculoskeletal"],
    ["/fr/glossary/synovium", "/glossary/synovium"],
    ["/fr/glossary/ankylosis", "/glossary/ankylosis"],
    ["/fr/glossary/seronegative", "/glossary/seronegative"],
    ["/es/glossary/synovium", "/glossary/synovium"],
    ["/es/glossary/methotrexate", "/glossary/methotrexate"],
    ["/fr/glossary/methotrexate", "/glossary/methotrexate"],
    ["/es/glossary/ankylosis", "/glossary/ankylosis"],
    ["/pt/glossary/pain-scale", "/glossary/pain-scale"],
    ["/es/glossary/facet-joint-injection", "/glossary/facet-joint-injection"],
    ["/de/glossary/synovium", "/glossary/synovium"],
    ["/de/glossary/enthesitis", "/glossary/enthesitis"],
    ["/pt/glossary/etanercept", "/glossary/etanercept"],
    ["/fr/glossary/blue-badge", "/glossary"],
    ["/es/glossary/ultrasound", "/glossary"],
    ["/pt/glossary/septic-arthritis", "/glossary"],
  ]) {
    add(from, to);
  }

  // Bare /{blog-slug} soft-404s (missing /blog/ prefix) → canonical article.
  try {
    const blogSlugs = JSON.parse(read("src/data/blog-slugs.generated.json"));
    if (Array.isArray(blogSlugs)) {
      for (const slug of blogSlugs) {
        if (typeof slug === "string" && slug.length > 2) add(`/${slug}`, `/blog/${slug}`);
      }
    }
  } catch {
    /* generated list may be absent on first bootstrap */
  }

  for (const { from, to } of wrongPrefixBlogRedirects()) add(from, to);

  // Flatten chains (A->B->C becomes A->C) so legacy URLs land on the final
  // canonical page in one hop; cycle-safe.
  const byFrom = new Map(pairs.map((r) => [r.from, r.to]));
  const resolveFinal = (to) => {
    const seen = new Set();
    let current = to;
    while (byFrom.has(current) && !seen.has(current)) {
      seen.add(current);
      current = byFrom.get(current);
    }
    return current;
  };
  return pairs
    .map((r) => ({ from: r.from, to: resolveFinal(r.to) }))
    .filter((r) => r.from !== r.to);
}

export function exactRedirectPathSet() {
  return new Set(exactRedirects().map((r) => r.from));
}

export function normalizePath(pathname) {
  if (!pathname) return "/";
  const collapsed = String(pathname).split("?")[0].split("#")[0].replace(/\/{2,}/g, "/");
  if (collapsed.length > 1 && collapsed.endsWith("/")) return collapsed.slice(0, -1);
  return collapsed || "/";
}

export function buildRedirectHtml(from, to, social = null) {
  const dest = normalizePath(to);
  const abs = `${SITE}${dest}`;
  const safeDest = dest.replace(/</g, "");
  const jsDest = JSON.stringify(dest);
  const fromPath = normalizePath(from);
  const escapeHtml = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const title = social?.title || `Moved permanently to ${abs} | Living With Arthritis`;
  const description = social?.description || `This URL (${fromPath}) has permanently moved to ${abs}. Use the destination page on Living With Arthritis.`;
  // Social crawlers may not follow JS redirects. Describe the canonical article,
  // while keeping this document a redirect, not a second article page.
  const socialTags = social ? `
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${escapeHtml(abs)}" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Living With Arthritis" />
    <meta property="og:locale" content="en_GB" />
    <meta name="twitter:card" content="${social.ogImage ? "summary_large_image" : "summary"}" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />${social.ogImage ? `
    <meta property="og:image" content="${escapeHtml(social.ogImage)}" />
    <meta property="og:image:secure_url" content="${escapeHtml(social.ogImage)}" />
    <meta name="twitter:image" content="${escapeHtml(social.ogImage)}" />` : ""}` : "";
  // Lovable CDN ignores HTTP 301 files. These stubs must:
  // 1) never look like empty homepage soft-404s
  // 2) never be indexed as their own page (noindex) while still letting
  //    crawlers discover the destination via the canonical link
  // 3) send browsers to the destination immediately via location.replace.
  // No meta-refresh: Bing flags it ("MetaRefresh tag exists") and the
  // real 301 already lives in public/_redirects for hosts that honour it.
  return `<!DOCTYPE html>
<html lang="en-GB">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />${socialTags}
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href="${abs}" />
    <script>var q=new URLSearchParams(location.search);['s','post_type','output','orderby','add-to-cart','product_cat','p','page_id','attachment_id','replytocom','_r'].forEach(function(k){q.delete(k)});var qs=q.toString();location.replace(${jsDest}+(qs?'?'+qs:'')+location.hash);</script>
  </head>
  <body>
    <main>
      <h1>This URL has permanently moved</h1>
      <p>The page at <code>${fromPath}</code> is no longer published. Continue on the current page:</p>
      <p><a href="${safeDest}">${abs}</a></p>
      <p>Living With Arthritis (charity 1218461). If you followed an old bookmark or search result, update it to the link above.</p>
    </main>
  </body>
</html>
`;
}

/** Exact + common pattern rules for static-host redirect adapters. */
export function hostRedirectRules() {
  const exact = exactRedirects().map(({ from, to }) => ({
    source: from,
    destination: to,
    permanent: true,
  }));
  const patterns = [
    { source: "/about/", destination: "/about", permanent: true },
    { source: "/es/404", destination: "/", permanent: true },
    { source: "/fr/404", destination: "/", permanent: true },
    { source: "/de/404", destination: "/", permanent: true },
    { source: "/pt/404", destination: "/", permanent: true },
    { source: "/arthritis-support/:city/:condition", destination: "/arthritis-support/:city", permanent: true },
    { source: "/product/:slug", destination: "/supplements", permanent: true },
    { source: "/product-category/:path*", destination: "/supplements", permanent: true },
    { source: "/my-account/:path*", destination: "/community", permanent: true },
    { source: "/author/:slug", destination: "/authors/maxwell", permanent: true },
  ];
  const seen = new Set(exact.map((r) => r.source));
  return [...exact, ...patterns.filter((r) => !seen.has(r.source))];
}
