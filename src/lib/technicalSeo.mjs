export const SITE_ORIGIN = 'https://livingwitharthritis.org.uk';

export function cleanBrand(value) {
  return String(value ?? '').replace(/\bLiving With Arthritis\s+UK\b/gi,
    'Living With Arthritis');
}

/** Search-result limits. Every <title> and meta description is held to these. */
export const SEO_TITLE_MAX = 60;
export const SEO_DESCRIPTION_MAX = 155;
export const BRAND_SUFFIX = ' | Living With Arthritis';

/**
 * Owner-approved exact title (Louis, 21 Dec 2026) for
 * /blog/diabetes-arthritis-frailty-feet-uk. At 74 characters it exceeds the
 * 60-character limit, but it is kept verbatim — suffix included — by both
 * the static generator (fitSeoTitle) and the runtime (enforceTitle in
 * seoMeta.ts) so the two never drift.
 */
export const OWNER_APPROVED_EXACT_TITLE =
  'Diabetes: Symptoms, Causes, Treatment & Prevention | Living With Arthritis';

// Keep this approved 61-character title verbatim in the static and hydrated heads.
const APPROVED_HIP_RECOVERY_TITLE = 'Hip Replacement Recovery Week by Week | Living With Arthritis';
export function isOwnerApprovedExactTitle(title) {
  return title === OWNER_APPROVED_EXACT_TITLE || title === APPROVED_HIP_RECOVERY_TITLE;
}

/** Last-resort cut at a word boundary, with an ellipsis. */
export function truncateOnWord(text, max) {
  const value = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (value.length <= max) return value;
  const slice = value.slice(0, Math.max(1, max - 1));
  const space = slice.lastIndexOf(' ');
  // Always cut at a word boundary when one exists. A mid-word fallback is
  // only used when the first word itself is longer than the limit.
  const base = space >= 1 ? slice.slice(0, space) : slice;
  return base.replace(/[\s\-–—,;:.&]+$/, '') + '…';
}

const DANGLING_END = /\s(?:a|an|and|as|at|by|for|from|in|into|of|on|or|the|to|vs|with|without|your|&)$/i;

/**
 * Shorten a long title without an ellipsis where possible: drop a trailing
 * "(UK)" / "in the UK" / year, then cut at the last clause break (":", "—",
 * "–", ",", "?") that leaves a complete phrase of at least 24 characters.
 * Falls back to a word-boundary cut with an ellipsis.
 */
export function shortenTitle(value, max = SEO_TITLE_MAX) {
  let title = cleanBrand(value).replace(/\s+/g, ' ').trim().replace(/(?:…|\.\.\.)$/, '').trim();
  if (title.length <= max) return title;
  // A trailing parenthetical (region, "(UK Guide)", year) is the first thing
  // to drop: city-service titles such as "Arthritis Support Groups for
  // Arthritis in London (Greater London) — Local UK Guide" otherwise cut
  // mid-parenthesis with an ellipsis (61 pages, 20 Dec 2026 sweep).
  for (const pattern of [/\s*\([^)]*\)\s*(?:—|–|-|:)\s*[^—–:-]*$/, /\s*\([^)]*\)$/, /\s+in the UK$/i, /,?\s+UK$/i, /\s+(?:19|20)\d{2}$/]) {
    const stripped = title.replace(pattern, '').trim();
    if (stripped.length >= 24) title = stripped;
    if (title.length <= max) return title;
  }
  let best = '';
  for (const match of title.matchAll(/\s*(?::|—|–|,|\?|\|)\s/g)) {
    const cut = title.slice(0, match.index + (match[0].trim() === '?' ? 1 : 0)).replace(/[\s,:;—–|]+$/, '');
    if (cut.length >= 24 && cut.length <= max && !DANGLING_END.test(cut)) best = cut;
  }
  if (best) return best;
  // Last resort: word-boundary cut with no ellipsis and no dangling joiner
  // (e.g. "…in Newcastle upon Tyne" titles that fit no clause break).
  const words = title.slice(0, max + 1).split(' ');
  if (title[max] !== ' ') words.pop();
  while (words.length) {
    const last = words[words.length - 1].replace(/[\s,;:—–\-.!?…]+$/, '');
    if (!last || /^(?:a|an|and|as|at|by|for|from|in|into|of|on|or|the|to|vs|with|without|your|&|upon)$/i.test(last)) { words.pop(); continue; }
    words[words.length - 1] = last;
    break;
  }
  return words.join(' ');
}

/**
 * Final <title>: "Headline | Living With Arthritis" when it fits in 60
 * characters, otherwise the headline alone (never a second or clipped brand),
 * shortened at a clause break if it is still too long.
 */
export function fitSeoTitle(value, { brand = true } = {}) {
  const raw = cleanBrand(value).replace(/\s+/g, ' ').trim();
  if (isOwnerApprovedExactTitle(raw)) return raw;
  const headline = raw.endsWith(BRAND_SUFFIX) ? raw.slice(0, -BRAND_SUFFIX.length).trim() : raw;
  if (!headline) return brand ? BRAND_SUFFIX.slice(3) : '';
  if (brand || raw.endsWith(BRAND_SUFFIX)) {
    const branded = `${headline}${BRAND_SUFFIX}`;
    if (branded.length <= SEO_TITLE_MAX) return branded;
  }
  return shortenTitle(headline, SEO_TITLE_MAX);
}

/**
 * Meta description held to 155 characters. Prefers the last complete
 * sentence that fits (at least 90 characters, so the result is never a
 * stub); otherwise cuts at a word boundary and drops dangling joiners.
 * No ellipsis: 161 indexable pages shipped a mid-sentence "…" on
 * 20 Dec 2026 because the old cut ignored sentence boundaries. Mirrors
 * trimDescription in scripts/route-head-fallback.mjs.
 */
export function fitSeoDescription(value) {
  let desc = cleanBrand(value).trim().replace(/\s+/g, ' ');
  // Curated head data baked in a trailing ellipsis at an earlier truncation
  // (71 pages); treat it as truncated text, not a finished description.
  const bakedEllipsis = /(?:…|\.\.\.)$/.test(desc);
  if (bakedEllipsis) desc = desc.replace(/(?:…|\.\.\.)$/, '').trim();
  if (desc.length <= SEO_DESCRIPTION_MAX && !bakedEllipsis) return desc;
  const head = desc.slice(0, SEO_DESCRIPTION_MAX + 1);
  let sentenceEnd = -1;
  for (const m of head.matchAll(/[.!?](?= )/g)) {
    // Skip abbreviations such as "no." so we never stop at "(no."
    if (!/\bno$/i.test(head.slice(0, m.index))) sentenceEnd = m.index;
  }
  if (sentenceEnd >= 90) return desc.slice(0, sentenceEnd + 1);
  const words = desc.slice(0, SEO_DESCRIPTION_MAX + 1).split(' ');
  if (desc.length > SEO_DESCRIPTION_MAX && desc[SEO_DESCRIPTION_MAX] !== ' ') words.pop();
  while (words.length) {
    const last = words[words.length - 1].replace(/[\s,;:—–\-.!?…]+$/, '');
    if (!last || /^(?:a|an|and|as|at|based|by|explaining|for|from|how|in|into|of|on|or|plus|the|to|vs|what|when|where|which|who|why|with|without|your|&)$/i.test(last)) { words.pop(); continue; }
    words[words.length - 1] = last;
    break;
  }
  return words.join(' ');
}

export function canonicalPath(value) {
  const path = String(value || '/').split(/[?#]/)[0];
  return ('/' + path.replace(/^\/+/, '')).replace(/\/{2,}/g, '/')
    .replace(/\/$/, '') || '/';
}

/**
 * Benefits, parking, insurance and service-access pages. They stay ordinary
 * WebPages unless their own head data already records a review or condition.
 */
const NON_HEALTH_GUIDE_PATHS = new Set([
  '/guides',
  '/guides/benefits-pip',
  '/guides/pip-vs-attendance-allowance',
  '/guides/blue-badge-vs-disability-parking',
  '/guides/insurance-coverage',
  '/guides/work-with-arthritis',
  '/guides/disability-support',
  '/guides/free-arthritis-resources-uk',
  '/guides/caring-for-someone-with-arthritis',
  '/guides/health-services',
  '/guides/nhs-vs-private-rheumatology',
  '/guides/physio-self-referral-vs-gp-referral',
]);

/** Exercise, condition and self-management guides that give health advice. */
export function isHealthAdviceGuide(route) {
  const path = canonicalPath(route);
  if (NON_HEALTH_GUIDE_PATHS.has(path)) return false;
  return path.startsWith('/guides/') || path.startsWith('/treatments/');
}

/**
 * English hreflang clusters for the single-domain multi-region strategy.
 * Shared by the static patch (scripts/lib/english-alternates.mjs) and the
 * runtime <SeoDefaults /> so both emit the same cluster and cannot drift.
 *
 * Universal clinical pages (conditions, exercises, diet, supplements,
 * treatments, library, health-advice guides and clinical blog posts) get the
 * full UK/US/CA/AU/IN cluster: same English content, one URL per page, no
 * duplicate pages. Country-specific UK benefits content (PIP, Attendance
 * Allowance, Blue Badge and the benefits blog category) stays bound to en-GB.
 * Everything else keeps the generic English cluster.
 *
 * Never label translated pages as English or fabricate country/language
 * versions.
 */
export const HREFLANG_UNIVERSAL_LANGS = ["en-GB", "en-US", "en-CA", "en-AU", "en-IN", "x-default"];
export const HREFLANG_UK_ONLY_LANGS = ["en-GB", "x-default"];
export const HREFLANG_DEFAULT_LANGS = ["en", "en-GB", "x-default"];
export const HREFLANG_MANAGED_LANGS = ["en", "en-GB", "en-US", "en-CA", "en-AU", "en-IN", "x-default"];
export const HREFLANG_UK_ONLY_BLOG_CATEGORY = "Benefits, PIP & work";
export const HREFLANG_UNIVERSAL_BLOG_CATEGORIES = new Set([
  "Conditions",
  "Joint Pain & Conditions",
  "Exercise & movement",
  "Diet & lifestyle",
  "Treatments & medicines",
  "Pain & flares",
  "Surgery & recovery",
  "Mental health & fatigue",
  "Carers & family",
]);

const HREFLANG_UNIVERSAL_PREFIX = /^\/(conditions|exercises|diet|supplements|treatments|library)(\/|$)/;

/** Locale set a route declares. Pure classification: no page content is read.
 * blogCategory is the post's category for /blog/* routes; when it is unknown
 * the generic English cluster is used (same as the static patch). */
export function hreflangLangsFor(route, blogCategory) {
  const clean = String(route || "/").split(/[?#]/)[0];
  const path = clean === "/" ? "/" : clean.replace(/\/+$/, "");
  if (path.startsWith("/blog/")) {
    if (blogCategory === HREFLANG_UK_ONLY_BLOG_CATEGORY) return HREFLANG_UK_ONLY_LANGS;
    if (blogCategory && HREFLANG_UNIVERSAL_BLOG_CATEGORIES.has(blogCategory)) return HREFLANG_UNIVERSAL_LANGS;
    return HREFLANG_DEFAULT_LANGS;
  }
  if (HREFLANG_UNIVERSAL_PREFIX.test(path)) return HREFLANG_UNIVERSAL_LANGS;
  if (path.startsWith("/guides/")) {
    return isHealthAdviceGuide(path) ? HREFLANG_UNIVERSAL_LANGS : HREFLANG_UK_ONLY_LANGS;
  }
  return HREFLANG_DEFAULT_LANGS;
}

/** Return the cleaned search title (brand-normalised); no suffix is added. */
export function distinctSeoTitle(title, _headline) {
  return cleanBrand(title).trim();
}

function labelFromItemUrl(item) {
  if (!item) return '';
  try {
    const path = new URL(item, SITE_ORIGIN).pathname.replace(/\/+$/, '') || '/';
    if (path === '/') return 'Home';
    const slug = decodeURIComponent(path.split('/').filter(Boolean).pop() || '');
    return slug.replace(/[-_]+/g, ' ').replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
  } catch {
    return '';
  }
}

/** Every BreadcrumbList entry needs both a visible name and an item URL. */
export function breadcrumbListItems(items) {
  const out = [];
  for (const raw of items || []) {
    if (!raw || typeof raw !== 'object') continue;
    const item = String(raw.item || '').trim();
    let name = cleanBrand(raw.name).replace(/\s+/g, ' ').trim();
    if (!name) name = labelFromItemUrl(item);
    if (!name || !item) continue;
    out.push({ '@type': 'ListItem', position: out.length + 1, name, item });
  }
  return out;
}

function schemaPersonKey(value) {
  if (!value) return '';
  if (typeof value === 'string') return value.trim().toLowerCase();
  if (Array.isArray(value)) return schemaPersonKey(value[0]);
  if (typeof value === 'object') {
    return String(value['@id'] || value.url || value.name || '').trim().toLowerCase();
  }
  return '';
}

function schemaPersonIsMaxwell(value) {
  const key = schemaPersonKey(value);
  return Boolean(key) && (key.includes('maxwell') || key.includes('louis maxwell'));
}

/** Author self-review is not independent peer review. */
export function isIndependentReviewer(author, reviewer) {
  if (!reviewer) return false;
  if (author && (schemaPersonKey(author) === schemaPersonKey(reviewer)
    || (schemaPersonIsMaxwell(author) && schemaPersonIsMaxwell(reviewer)))) {
    return false;
  }
  // Site pages are written by Louis Maxwell unless a distinct author is named.
  // Repeating him as reviewedBy is self-review, so omit it.
  if (!author && schemaPersonIsMaxwell(reviewer)) return false;
  if (author && schemaPersonIsMaxwell(author) && schemaPersonIsMaxwell(reviewer)) return false;
  return true;
}

/** Remove invalid/retired sitewide properties, never infer review evidence. */
export function cleanJsonLd(value) {
  if (typeof value === 'string') return cleanBrand(value);
  if (Array.isArray(value)) return value.map(cleanJsonLd);
  if (!value || typeof value !== 'object') return value;
  const types = [value['@type']].flat();
  const out = {};
  for (const [key, item] of Object.entries(value)) {
    if (key === 'speakable' || key === 'medicalAudience') continue;
    if (key === 'reviewedBy' && types.some((t) =>
      ['Article', 'BlogPosting', 'NewsArticle'].includes(t))) continue;
    if (key === 'reviewedBy' && !isIndependentReviewer(value.author, item)) continue;
    if (key === 'geographicArea' && types.includes('MedicalAudience')) continue;
    // schema.org expects MedicalSpecialty enumeration URLs, not invented enums.
    if (key === 'medicalSpecialty' && [item].flat().some((x) =>
      typeof x === 'string' && !x.startsWith('https://schema.org/'))) continue;
    out[key] = cleanJsonLd(item);
  }
  if (types.includes('BreadcrumbList')) {
    out.itemListElement = breadcrumbListItems(value.itemListElement);
  }
  return out;
}

export function buildShareLinks(path, title, image = '') {
  const url = `${SITE_ORIGIN}${canonicalPath(path)}`;
  const u = encodeURIComponent(url);
  const text = encodeURIComponent(cleanBrand(title));
  return [
    { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { label: 'WhatsApp', href: `https://api.whatsapp.com/send?text=${text}%20${u}` },
    { label: 'Pinterest', href: `https://www.pinterest.com/pin/create/button/?url=${u}&description=${text}${image ? `&media=${encodeURIComponent(image)}` : ''}` },
    { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: 'X', href: `https://twitter.com/intent/tweet?url=${u}&text=${text}` },
  ];
}