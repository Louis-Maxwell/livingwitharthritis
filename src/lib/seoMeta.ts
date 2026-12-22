/**
 * Meta title & description length enforcement.
 *
 * Rules:
 *  - Composed <title> (including any " | Site Name" suffix) ≤ 60 chars.
 *  - <meta name="description"> between 120–155 chars.
 *
 * Enforcement is applied at render time by SeoHead and by direct Helmet
 * callers via the exported helpers. Dev builds also warn when input
 * violates the limits so authors see the issue in the console.
 */

import { cleanBrand, shortenTitle, fitSeoDescription, SEO_TITLE_MAX, SEO_DESCRIPTION_MAX, OWNER_APPROVED_EXACT_TITLE } from './technicalSeo.mjs';
const SITE_SUFFIX = " | Living With Arthritis";
const SHORT_SITE_SUFFIX = " | LWA"; // legacy; no longer appended
const MAX_TITLE = SEO_TITLE_MAX;
const MAX_DESC = SEO_DESCRIPTION_MAX;
const MIN_DESC = 120;

const isDev =
  typeof import.meta !== "undefined" &&
  // Vite injects import.meta.env.DEV; guard so non-Vite tooling doesn't crash.
  !!(import.meta as unknown as { env?: { DEV?: boolean } }).env?.DEV;

export interface EnforceTitleOptions {
  includeSiteName?: boolean;
  route?: string;
}

/** Returns a title guaranteed to be ≤ 60 chars once the suffix is applied. */
export function enforceTitle(
  rawTitle: string,
  opts: EnforceTitleOptions = {},
): string {
  const { includeSiteName = true, route } = opts;
  const title = cleanBrand(rawTitle).trim().replace(/\s+/g, " ");

  // Owner-approved exact title (Louis, 21 Dec 2026): 74 chars, kept verbatim
  // rather than shortened, so rendered and static titles match exactly.
  // Matched on the title alone, not the route: SeoDefaults re-enforces
  // document.title with includeSiteName:false and no route, and must not
  // strip the suffix the static head shipped. Mirrors fitSeoTitle.
  if (title === OWNER_APPROVED_EXACT_TITLE) {
    return title;
  }

  if (!includeSiteName) {
    if (title.length <= MAX_TITLE) return title;
    if (isDev) warnLength("title", title.length, MAX_TITLE, route, title);
    return shortenTitle(title, MAX_TITLE);
  }

  const composed = `${title}${SITE_SUFFIX}`;
  if (composed.length <= MAX_TITLE) return composed;

  // One brand suffix only (" | Living With Arthritis"); when it does not fit
  // we keep the unique page title rather than a second, abbreviated brand tag.
  // Preserve the unique page title before preserving branding. Truncating the
  // page title to make room for the suffix caused hundreds of programmatic
  // city/condition pages to collapse onto identical titles.
  if (isDev) warnLength("title", composed.length, MAX_TITLE, route, composed);
  return title.length <= MAX_TITLE ? title : shortenTitle(title, MAX_TITLE);
}

/** Returns a description ≤ 155 chars. Warns (dev only) when < 120. */
export function enforceDescription(
  rawDesc: string,
  route?: string,
): string {
  const desc = cleanBrand(rawDesc).trim().replace(/\s+/g, " ");
  if (desc.length > MAX_DESC) {
    if (isDev) warnLength("description", desc.length, MAX_DESC, route, desc);
    return fitSeoDescription(desc);
  }
  if (isDev && desc.length > 0 && desc.length < MIN_DESC) {
    warnLength("description", desc.length, MIN_DESC, route, desc);
  }
  return desc;
}

/** Dev-only helper for direct-Helmet callers to log any violation. */
export function assertMetaLengths(
  route: string,
  title: string,
  description: string,
): void {
  if (!isDev) return;
  if (title.length > MAX_TITLE && title.trim() !== OWNER_APPROVED_EXACT_TITLE) {
    warnLength("title", title.length, MAX_TITLE, route, title);
  }
  if (description.length > MAX_DESC) {
    warnLength("description", description.length, MAX_DESC, route, description);
  } else if (description.length > 0 && description.length < MIN_DESC) {
    warnLength("description", description.length, MIN_DESC, route, description);
  }
}

function warnLength(
  kind: "title" | "description",
  actual: number,
  max: number,
  route: string | undefined,
  value: string,
): void {
  const location = route ? ` for ${route}` : "";
  const preview = value.length > 120 ? `${value.slice(0, 117)}…` : value;
  // Authoring feedback only: this is guarded by isDev at the call sites and
  // never changes rendered metadata or production behaviour.
  console.warn(
    `[seo] ${kind}${location} is ${actual} characters (limit ${max}): ${preview}`,
  );
}

export const SEO_LIMITS = {
  MAX_TITLE,
  MAX_DESC,
  MIN_DESC,
  SITE_SUFFIX,
  SHORT_SITE_SUFFIX,
} as const;
