/**
 * Canonical redirects for Search Console clean-up.
 *
 * Google was classifying empty locale prefixes, unknown city hubs, and
 * combinatorial thin templates as soft 404s (HTTP 200 + thin/empty body).
 * This map is the client-side fallback; `public/_redirects` is the HTTP 301
 * source of truth when the host honours it.
 */
import { BLOG_SLUG_REDIRECTS } from "@/data/blogRedirects";
import prerenderRoutes from "@/data/prerender-routes.generated.json";
import blogSlugsGenerated from "@/data/blog-slugs.generated.json";
import { ukCities } from "@/data/ukCities";
import { CITY_SERVICE_SLUGS, services as CITY_SERVICE_TOPICS } from "@/data/city-services";
import exerciseConditionMerges from "@/data/exerciseConditionMerges.json";
import {
  TRANSLATED_BASE_PATHS,
  detectLangFromPath,
  stripLangPrefix,
} from "@/lib/translations";

const CITY_SLUGS = new Set(ukCities.map((c) => c.slug));
const PUBLISHED_BLOG_SLUGS = new Set(
  (blogSlugsGenerated as string[]).filter((s) => typeof s === "string" && s.length > 2),
);

/** Closest live city hub for GSC soft-404 city URLs that were never real pages. */
export const CITY_HUB_ALIASES: Record<string, string> = {
  stockport: "manchester",
  stirling: "glasgow",
  // southampton/cambridge/wolverhampton hubs are noindex thin doorways →
  // alias GSC soft-404s onto nearby indexable city hubs instead.
  winchester: "portsmouth",
  bradford: "leeds",
  "milton-keynes": "london",
  oswestry: "stoke-on-trent",
  shrewsbury: "birmingham",
};

const EXERCISE_TYPES = new Set([
  "swimming",
  "yoga",
  "cycling",
  "walking",
  "tai-chi",
  "pilates",
  "stretching",
  "strength-training",
]);
const EXERCISE_JOINTS = new Set([
  "knee",
  "hip",
  "shoulder",
  "hand",
  "back",
  "ankle",
]);

const JOINT_EXERCISE_HUB: Record<string, string> = {
  neck: "/exercises/neck-arthritis-exercises",
  ankle: "/exercises/ankle-arthritis-exercises",
  knee: "/guides/knee-exercises-for-osteoarthritis",
  hip: "/conditions/hip-arthritis",
  shoulder: "/conditions/shoulder-arthritis",
  hand: "/conditions/hand-arthritis",
  back: "/exercises",
};

const LIVE_PATHS = new Set(
  (prerenderRoutes as string[])
    .filter((path): path is string => typeof path === "string")
    .map((path) => (path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path)),
);

const CANONICAL_PREFIX_ORDER = [
  "guides",
  "conditions",
  "exercises",
  "faq",
  "library",
  "supplements",
] as const;

function canonicalPathForKnownSlug(slug: string): string | null {
  for (const prefix of CANONICAL_PREFIX_ORDER) {
    const candidate = `/${prefix}/${slug}`;
    if (!LIVE_PATHS.has(candidate)) continue;
    if (EXACT_SEO_REDIRECTS[candidate]) {
      // Never treat a redirect stub as the canonical home.
      continue;
    }
    return candidate;
  }
  return null;
}

export const EXACT_SEO_REDIRECTS: Record<string, string> = {
  // Locale glossary stubs (24 Dec 2026 policy: no translated glossary is advertised).
  "/fr/glossary/enthesitis": "/glossary/enthesitis",
  "/de/glossary/musculoskeletal": "/glossary/musculoskeletal",
  "/pt/glossary/dass-score": "/glossary/dass-score",
  "/de/glossary/seronegative": "/glossary/seronegative",
  "/pt/glossary/ankylosis": "/glossary/ankylosis",
  "/es/glossary/musculoskeletal": "/glossary/musculoskeletal",
  "/fr/glossary/synovium": "/glossary/synovium",
  "/fr/glossary/ankylosis": "/glossary/ankylosis",
  "/fr/glossary/seronegative": "/glossary/seronegative",
  "/es/glossary/synovium": "/glossary/synovium",
  "/es/glossary/methotrexate": "/glossary/methotrexate",
  "/fr/glossary/methotrexate": "/glossary/methotrexate",
  "/es/glossary/ankylosis": "/glossary/ankylosis",
  "/pt/glossary/pain-scale": "/glossary/pain-scale",
  "/es/glossary/facet-joint-injection": "/glossary/facet-joint-injection",
  "/de/glossary/synovium": "/glossary/synovium",
  "/de/glossary/enthesitis": "/glossary/enthesitis",
  "/pt/glossary/etanercept": "/glossary/etanercept",
  "/fr/glossary/blue-badge": "/glossary",
  "/es/glossary/ultrasound": "/glossary",
  "/pt/glossary/septic-arthritis": "/glossary",

  // Bare locale roots: the four stub pages were serving a 200 meta-refresh
  // document, which search engines flag as a soft redirect. Send them to the
  // English homepage with a real 301 (and a noindex + canonical stub for hosts
  // that ignore _redirects). Deeper locale paths keep their own exact rules.
  "/de": "/",
  "/fr": "/",
  "/es": "/",
  "/es/sitemap.xml": "/sitemap.xml",
  "/es/sitemap-index.xml": "/sitemap-index.xml",
  "/pt": "/",
  // GSC hard 404s (24 Dec 2026) → nearest live equivalents.
  "/glossary/arthritis": "/conditions/arthritis",
  "/library/managing-arthritis": "/library",
  "/library/managing-arthritis/work": "/guides/work-with-arthritis",
  "/tracker": "/resources/symptom-flare-tracker",
  "/pip": "/guides/benefits-pip",
  "/authors/louis-maxwell": "/authors/maxwell",
  "/reviewers/louis-maxwell": "/authors/maxwell",
  "/reviewers/maxwell": "/authors/maxwell",
  "/blog/knee-arthritis-exercises": "/guides/knee-exercises-for-osteoarthritis",
  "/blog/knee-arthritis-exercises-uk": "/guides/knee-exercises-for-osteoarthritis",
  // Pillar consolidation 2026-10-31: thin duplicate hubs merged into the
  // full pillar guides; the old OA blog slug never had a post.
  "/diet": "/guides/diet",
  "/benefits-pip": "/guides/benefits-pip",
  "/blog/osteoarthritis-guide": "/conditions/osteoarthritis",
  // Paused placeholder pages removed 2026-09 (shop never launched, buddy
  // matching and podcast not running). 301 to the closest live page.
  "/shop": "/supplements",
  // Legacy WordPress/WooCommerce URLs (GSC Page indexing, 14 Dec 2026 data:
  // soft-404 + blocked-by-robots groups). No shop/account/checkout route
  // exists on this site, so these 301 to the closest live equivalent and
  // stay crawlable (not robots-blocked) so Google can recrawl and drop them.
  "/cart": "/supplements",
  "/checkout": "/donate",
  "/my-account": "/community",
  "/product-category": "/supplements",
  "/author/admin": "/authors/maxwell",
  // Duplicate without canonical (GSC: Google chose a different canonical):
  // calcific tendinitis rendered the calcific periarthritis page verbatim.
  "/conditions/calcific-tendinitis": "/conditions/calcific-periarthritis",
  "/buddy": "/community/connect-groups",
  "/buddy/match": "/community/connect-groups",
  "/podcasts": "/community",
  // Bing Webmaster 13 Dec 2026: legacy URLs Bing still crawls with no
  // route. 301 to the closest live canonical page; kept out of sitemaps.
  "/connect": "/community/connect-groups",
  "/nhs-waiting-list-help": "/arthritis-waiting-list-help",
  "/about-arthritis": "/conditions/arthritis",
  "/pain-journal": "/resources/symptom-flare-tracker",
  "/ai-safety": "/ai-guidelines",
  // Superseded by Louis's reviewed gout guide (12 Dec 2026).
  "/blog/lwa-archive-gout-causes-symptoms-and-treatment": "/blog/gout-symptoms-treatment-self-management",
  "/exercise-hub": "/exercises",
  "/conditions": "/conditions/arthritis",
  // Flagship consolidation (Dec 2026, confirmed by Louis): "arthritis" /
  // "what is arthritis" has one flagship — /conditions/arthritis. The
  // blog and library duplicates retire here. Their source files stay
  // published in data, as with /blog/knee-arthritis-exercises-uk, so the
  // redirect tables and catalog stay consistent; the gate, sitemap and
  // listings all treat these as retired.
  "/library/arthritis": "/conditions/arthritis",
  // OA/RA cannibalisation consolidation (14 Dec 2026, approved by Louis):
  // the condition pages are the primaries; the thin library notes retire
  // here. Source topics stay in data, as with /library/arthritis above.
  "/library/osteoarthritis": "/conditions/osteoarthritis",
  "/library/rheumatoid-arthritis": "/conditions/rheumatoid-arthritis",
  "/blog/what-is-arthritis": "/conditions/arthritis",
  "/blog/lwa-archive-what-is-arthritis": "/conditions/arthritis",
  // The statistics archive post was merged into "what is arthritis" in
  // Oct 2026; that guide is now the flagship, so the statistics slug
  // hops directly there (single hop).
  "/blog/lwa-archive-arthritis-statistics-in-the-uk": "/conditions/arthritis",
  // Bare slugs, as with "/knee-arthritis-exercises-uk" above: the shared
  // map lists /{slug} -> /blog/{slug} for every published slug, and the
  // resolver collapses that hop to the flagship — so the bare slug must
  // be an exact entry too, or the map/resolver lockstep test fails.
  "/what-is-arthritis": "/conditions/arthritis",
  "/lwa-archive-what-is-arthritis": "/conditions/arthritis",
  // /arthritis is already a client-side Navigate in App.tsx; listed here
  // so the shared map (and public/_redirects) is the single registry.
  // Arthritis treatment consolidation (Dec 2026, clinically reviewed by
  // Louis): the blog treatment hub retires into the dedicated
  // /conditions/arthritis-treatment page. Source post stays published in
  // data, as with the flagship consolidation above; gate, sitemap and
  // listings treat it as retired. Bare/archive slugs are exact entries
  // too, or the map/resolver lockstep test fails.
  "/blog/arthritis-treatment-hub": "/conditions/arthritis-treatment",
  "/arthritis-treatment-hub": "/conditions/arthritis-treatment",
  "/blog/lwa-archive-arthritis-treatment-options": "/conditions/arthritis-treatment",
  "/lwa-archive-arthritis-treatment-options": "/conditions/arthritis-treatment",
  "/about-us": "/about",
  "/trust-credibility": "/trust",
  "/medical-disclaimer": "/disclaimer",
  "/claims-policy": "/about/editorial-claims-policy",
  "/privacy-policy": "/privacy",
  "/cookies-policy": "/cookies",
  "/terms-conditions": "/terms",
  "/zakat": "/donate",
  "/zakat-appeal": "/donate",
  "/es/corporate-partnerships": "/corporate-partnerships",
  "/fr/corporate-partnerships": "/corporate-partnerships",
  "/de/corporate-partnerships": "/corporate-partnerships",
  "/pt/corporate-partnerships": "/corporate-partnerships",
  // Unrouted cluster-hub stubs that previously 200'd as empty library topics.
  "/library/osteoarthritis-hub": "/conditions/osteoarthritis",
  "/library/rheumatoid-arthritis-hub": "/conditions/rheumatoid-arthritis",
  "/library/pain-management-hub": "/guides/arthritis-pain-relief",
  "/library/exercise-hub": "/exercises",
  "/library/nutrition-hub": "/guides/diet",
  // Duplicate without canonical — keep one clear glucosamine URL.
  // Blog taxonomy v2 (Oct 2026): old category hubs -> new primary categories.
  "/blog/category/nutrition": "/blog/category/diet-lifestyle",
  "/blog/category/lifestyle": "/blog/category/diet-lifestyle",
  "/blog/category/supplements": "/blog/category/diet-lifestyle",
  "/blog/category/health": "/blog/category/conditions",
  "/blog/category/mental-health": "/blog/category/mental-health-fatigue",
  "/blog/category/treatment": "/blog/category/treatments",
  "/blog/category/frailty": "/blog/category/exercise",
  "/library/glucosamine": "/supplements/glucosamine",
  // Crawl hygiene Nov 2026: typo / duplicate library topics + noindex doorways
  // consolidate to canonical pages so crawlers stop wasting budget.
  "/library/mtx-methotrexal": "/library/methotrexate",
  "/library/osteoporosis-osteoporosis": "/library/osteoporosis",
  "/library/hypermobility-and": "/library/hypermobility",
  "/library/sore-bottom-back": "/library/back-exercises",
  "/library/naproxen-500mg": "/library/naproxen",
  "/library/naproxen-adverse": "/library/naproxen-side-effects",
  "/library/turmeric-benefits": "/library/turmeric",
  "/library/discomfort-knee": "/library/knee-support",
  "/library/manchester-marathon": "/library",
  "/library/lower-back-back": "/library/back-exercises",
  // Thin / low-value paths discovered-not-indexed — point to live hubs.
  // Alternate canonical — no dedicated hip exercises subpage; send to the guide.
  "/conditions/hip-arthritis/exercises": "/guides/hip-exercises-for-osteoarthritis",
  // Diet-subpages consolidation (approved 14 Dec 2026, Option A): thin
  // subpages folded into their parent condition pages, which already
  // cover exercises/diet. Out of sitemap and internal subpage nav.
  "/conditions/elbow-arthritis/exercises": "/conditions/elbow-arthritis",
  "/conditions/elbow-arthritis/diet": "/conditions/elbow-arthritis",
  "/conditions/polymyalgia-rheumatica/diet": "/conditions/polymyalgia-rheumatica",
  "/exercises/knee": "/guides/knee-exercises-for-osteoarthritis",
  // Guessed diet guide URL served the homepage shell (soft 404); send to the diet hub.
  "/guides/arthritis-diet": "/guides/diet",
  "/guides/anti-inflammatory-diet": "/guides/diet",
  // Published slug kept out of EXACT so prerender/catalog integrity still list it;
  // App.tsx Navigate + public/_redirects 301 to the guide. Legacy variants below
  // hop directly to the guide (no soft intermediate).
  "/blog/knee-osteoarthritis-exercises": "/guides/knee-exercises-for-osteoarthritis",
  "/blog/knee-exercises-arthritis": "/guides/knee-exercises-for-osteoarthritis",
  "/knee-arthritis-exercises-uk": "/guides/knee-exercises-for-osteoarthritis",
  // Flare-up consolidation (31 Oct 2026): duplicate flare guides 301 to the pillar.
  "/blog/arthritis-flare-management": "/arthritis-flare-ups",
  "/faq/arthritis-flare-management": "/arthritis-flare-ups",
  "/guides/sarcopenia-muscle-control": "/guides/sarcopenia-muscle-loss",
  // Thin GSC city doorway — send to the RA hub, do not promote city×condition pages.
  "/arthritis-support/sheffield/rheumatoid-arthritis": "/conditions/rheumatoid-arthritis",
  // GSC soft-404 locale junk → English equivalent (exact stubs for Lovable SPA hosts).
  "/de/glossary/facet-joint-injection": "/glossary/facet-joint-injection",
  "/de/glossary/methotrexate": "/glossary/methotrexate",
  "/de/glossary/ankylosis": "/glossary/ankylosis",
  "/de/glossary/bone-density": "/glossary/bone-density",
  "/de/glossary/cartilage": "/glossary/cartilage",
  "/es/glossary/pain-scale": "/glossary/pain-scale",
  "/es/glossary/self-referral": "/glossary/self-referral",
  "/es/glossary/bone-density": "/glossary/bone-density",
  "/es/glossary/codeine": "/glossary/codeine",
  "/es/glossary/enthesitis": "/glossary/enthesitis",
  "/es/glossary/bisphosphonates": "/glossary/bisphosphonates",
  "/es/glossary/hydroxychloroquine": "/glossary/hydroxychloroquine",
  "/es/glossary/nice": "/glossary/nice",
  "/fr/glossary/nice": "/glossary/nice",
  "/fr/glossary/bisphosphonates": "/glossary/bisphosphonates",
  "/fr/glossary/hydroxychloroquine": "/glossary/hydroxychloroquine",
  "/fr/guides/wet-vs-dry-heat-therapy": "/guides/wet-vs-dry-heat-therapy",
  "/es/guides/wet-vs-dry-heat-therapy": "/guides/wet-vs-dry-heat-therapy",
  "/de/pets/pet-weight-and-joint-health": "/pets/pet-weight-and-joint-health",
  "/fr/uk/coventry/waiting-list-help": "/arthritis-support/coventry",
  "/pain-relief": "/guides/arthritis-pain-relief",
  "/guides/pain-relief": "/guides/arthritis-pain-relief",
  "/disability-support": "/guides/disability-support",
  "/waiting-list": "/arthritis-waiting-list-help",
  "/waiting-list-help": "/arthritis-waiting-list-help",
  "/diet-hub": "/guides/diet",
  "/de/uk/coventry/waiting-list-help": "/arthritis-support/coventry",
  // Semrush soft-404 / duplicate-homepage-title URLs (still live as SPA shell).
  "/self-help-tool": "/self-help",
  "/sitemap": "/site-index",
  "/regions/england": "/arthritis-support",
  "/regions/northern-ireland": "/blog/free-arthritis-support-northern-ireland",
  "/finances": "/guides/benefits-pip",
  "/lived-experiences": "/community",
  "/impact-stories": "/community",
};

function normalizePath(pathname: string): string {
  if (!pathname) return "/";
  const noQuery = pathname.split("?")[0].split("#")[0];
  const collapsed = noQuery.replace(/\/{2,}/g, "/");
  if (collapsed.length > 1 && collapsed.endsWith("/")) {
    return collapsed.slice(0, -1);
  }
  return collapsed || "/";
}

function cityHubOrIndex(citySlug: string): string {
  if (CITY_SLUGS.has(citySlug)) return `/arthritis-support/${citySlug}`;
  const alias = CITY_HUB_ALIASES[citySlug];
  if (alias && CITY_SLUGS.has(alias)) return `/arthritis-support/${alias}`;
  return "/arthritis-support";
}

function resolveOnce(path: string): string | null {
  if (EXACT_SEO_REDIRECTS[path]) return EXACT_SEO_REDIRECTS[path];

  // Locale 404s must not stay as crawlable URLs.
  if (/^\/(es|fr|de|pt)\/404$/.test(path)) return "/";

  // Retired legacy article PDFs: send readers to the accessible HTML guide.
  const legacyPdf = path.match(/^\/articles\/(?:\d{3}-)?([a-z0-9-]+)\.pdf$/);
  if (legacyPdf) {
    const slug = BLOG_SLUG_REDIRECTS[legacyPdf[1]] ?? legacyPdf[1];
    return PUBLISHED_BLOG_SLUGS.has(slug) ? `/blog/${slug}` : "/blog";
  }
  if (path === "/articles" || path === "/downloads/arthritis-starter-guide-preview.pdf") {
    return path === "/articles" ? "/blog" : "/arthritis-starter-guide";
  }

  // Shop never launched; old product links land on the supplements hub.
  if (/^\/product\/[^/]+$/.test(path)) return "/supplements";
  if (/^\/product-category(\/|$)/.test(path)) return "/supplements";
  if (/^\/my-account(\/|$)/.test(path)) return "/community";
  if (/^\/author\/[^/]+$/.test(path)) return "/authors/maxwell";
  if (/^\/(wp-content|wp-admin|wp-includes)(\/|$)/.test(path)) return "/";
  if (path === "/wp-login.php" || path === "/xmlrpc.php") return "/";

  const lang = detectLangFromPath(path);
  if (lang !== "en") {
    const base = stripLangPrefix(path);
    if (TRANSLATED_BASE_PATHS.includes(base)) return null;
    if (base === "/404") return "/";
    return base === path ? "/" : base;
  }

  // Bare /{slug} (missing /blog/) — common soft-404 share typo. Legacy
  // renamed slugs resolve straight to the current article in one hop
  // (mirrors the bare-legacy stubs in scripts/seo-redirect-map.mjs);
  // published slugs resolve to themselves under /blog/.
  const bareBlog = path.match(/^\/([^/]+)$/);
  if (bareBlog) {
    const legacyDest = BLOG_SLUG_REDIRECTS[bareBlog[1]];
    if (legacyDest) return `/blog/${legacyDest}`;
    if (PUBLISHED_BLOG_SLUGS.has(bareBlog[1])) {
      return `/blog/${bareBlog[1]}`;
    }
  }

  const blogMatch = path.match(/^\/blog\/([^/]+)$/);
  if (blogMatch) {
    const dest = BLOG_SLUG_REDIRECTS[blogMatch[1]];
    if (dest) return `/blog/${dest}`;
    if (!PUBLISHED_BLOG_SLUGS.has(blogMatch[1])) {
      const canonical = canonicalPathForKnownSlug(blogMatch[1]);
      if (canonical) return canonical;
    }
  }

  // City×service pages merged into their city hubs (29 Dec 2026): the four
  // service sections now render on /arthritis-support/:city, and every old
  // /uk/:city/:service address 301s there in one hop.
  const cityService = path.match(/^\/uk\/([^/]+)\/([^/]+)$/);
  if (
    cityService &&
    CITY_SERVICE_SLUGS.includes(cityService[1]) &&
    (CITY_SERVICE_TOPICS as readonly string[]).includes(cityService[2])
  ) {
    return `/arthritis-support/${cityService[1]}`;
  }

  const cityCondition = path.match(/^\/arthritis-support\/([^/]+)\/([^/]+)$/);
  if (cityCondition) return cityHubOrIndex(cityCondition[1]);

  const cityHub = path.match(/^\/arthritis-support\/([^/]+)$/);
  if (cityHub && cityHub[1] !== "index" && !CITY_SLUGS.has(cityHub[1])) {
    return cityHubOrIndex(cityHub[1]);
  }

  // Exercise×condition pages merged into their joint keeper (30 Dec 2026):
  // the unindexed combinations 301 to the keeper, the four indexed stay live.
  const exerciseCondition = path.match(/^\/exercises\/([^/]+)\/for\/([^/]+)$/);
  if (exerciseCondition) {
    const merge = (exerciseConditionMerges.joints as Record<string, { keeper: string; merged: string[] }>)[
      exerciseCondition[1]
    ];
    if (merge && merge.merged.includes(exerciseCondition[2])) return merge.keeper;
  }

  const exerciseSlug = path.match(/^\/exercises\/([^/]+)$/);
  if (exerciseSlug) {
    const slug = exerciseSlug[1];
    if (JOINT_EXERCISE_HUB[slug] && !LIVE_PATHS.has(path)) {
      return JOINT_EXERCISE_HUB[slug];
    }
    const short = slug.match(/^([a-z0-9-]+)-for-([a-z]+)$/);
    if (
      short &&
      EXERCISE_TYPES.has(short[1]) &&
      EXERCISE_JOINTS.has(short[2]) &&
      !slug.endsWith("-arthritis")
    ) {
      return `/exercises/${short[1]}-for-${short[2]}-arthritis`;
    }
  }

  return null;
}

/**
 * Returns a destination path when `pathname` should 301, or null to render
 * the current route. Collapses redirect chains into a single hop.
 */
export function resolveSeoRedirect(pathname: string): string | null {
  const raw = String(pathname || "").split("?")[0].split("#")[0].replace(/\/{2,}/g, "/");
  const hadTrailingSlash = raw.length > 1 && raw.endsWith("/");
  let current = normalizePath(pathname);
  // Collapse /about/ → /about (and any other trailing-slash variants) unless a
  // stronger exact/pattern redirect wins below. Do not invent link rel=canonical.
  let dest: string | null = hadTrailingSlash ? current : null;
  const seen = new Set<string>([current]);
  for (let i = 0; i < 5; i++) {
    const next = resolveOnce(current);
    if (!next || seen.has(next)) break;
    seen.add(next);
    dest = next;
    current = next;
  }
  return dest;
}

/** WordPress/WooCommerce query params that only ever produced duplicate
 * variants of a clean URL (GSC alternate-canonical ?output=1 group). */
export const LEGACY_QUERY_PARAMS = [
  "s", "post_type", "output", "orderby", "add-to-cart", "product_cat",
  "p", "page_id", "attachment_id", "replytocom",
] as const;

export function stripLegacyQueryParams(search: string): string {
  const params = new URLSearchParams(search);
  let changed = false;
  for (const key of LEGACY_QUERY_PARAMS) {
    if (params.has(key)) { params.delete(key); changed = true; }
  }
  if (!changed) return search;
  const rest = params.toString();
  return rest ? `?${rest}` : "";
}

export function isIndexableCityHubPath(path: string): boolean {
  const match = path.match(/^\/arthritis-support\/([^/]+)$/);
  return Boolean(match && CITY_SLUGS.has(match[1]));
}
