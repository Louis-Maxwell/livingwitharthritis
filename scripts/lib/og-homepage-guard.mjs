import { decodeBasicEntities } from './strip-tags.mjs';

/**
 * Guard: a subpage's static social head must never be the homepage's.
 *
 * index.html ships the homepage og:/twitter: tags as the SPA shell default.
 * Every prerendered subpage must replace them with its own title,
 * description and URL (scripts/inject-canonicals.mjs +
 * scripts/lib/technical-head.mjs). If a route ever falls through that
 * pipeline, social previewers and non-JS crawlers see the homepage card
 * for that URL — the failure this guard exists to catch in CI.
 *
 * check-prerender-meta.mjs runs this over every built page; the unit test
 * in scripts/__tests__/og-homepage-guard.test.mjs pins the behaviour.
 */

const norm = (s) =>
  decodeBasicEntities(String(s ?? ''))
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

const normUrl = (s) => norm(s).replace(/\/$/, '');

/** Read a meta content value, tolerating either attribute order and
 *  apostrophes inside double-quoted values (e.g. "Raynaud's"). */
export function metaContent(html, attr, value) {
  const tag = new RegExp(
    `<meta\\b[^>]*\\b${attr}=["']${value}["'][^>]*>`,
    'i',
  ).exec(html)?.[0];
  if (!tag) return '';
  const m =
    /\bcontent="([^"]*)"/i.exec(tag) || /\bcontent='([^']*)'/i.exec(tag);
  return m ? m[1] : '';
}

export function titleContent(html) {
  const m = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html);
  return m ? m[1] : '';
}

export function canonicalHref(html) {
  const tag = /<link\b[^>]*\brel=["']canonical["'][^>]*>/i.exec(html)?.[0];
  if (!tag) return '';
  const m = /\bhref="([^"]*)"/i.exec(tag) || /\bhref='([^']*)'/i.exec(tag);
  return m ? m[1] : '';
}

/** The homepage social defaults, read from the index.html shell so the
 *  guard can never go stale against a renamed homepage title. */
export function homepageSocialDefaults(indexHtml) {
  const title = titleContent(indexHtml);
  const description = metaContent(indexHtml, 'name', 'description');
  return {
    title,
    description,
    ogTitle: metaContent(indexHtml, 'property', 'og:title') || title,
    ogDescription:
      metaContent(indexHtml, 'property', 'og:description') || description,
    ogUrl: metaContent(indexHtml, 'property', 'og:url'),
    twitterTitle: metaContent(indexHtml, 'name', 'twitter:title') || title,
    twitterDescription:
      metaContent(indexHtml, 'name', 'twitter:description') || description,
  };
}

/**
 * Issues for one built page. The homepage itself (route "/") is exempt:
 * its social head is supposed to equal the shell defaults. Every other
 * route must carry its own og:title/og:description/og:url, none of them
 * equal to the homepage's, and og:url must agree with the canonical.
 *
 * @returns {string[]} human-readable issue labels, empty when clean
 */
export function socialFallbackIssues(route, html, defaults) {
  if (!route || route === '/') return [];
  const issues = [];
  const ogTitle = metaContent(html, 'property', 'og:title');
  const ogDescription = metaContent(html, 'property', 'og:description');
  const ogUrl = metaContent(html, 'property', 'og:url');
  const twitterTitle = metaContent(html, 'name', 'twitter:title');
  const twitterDescription = metaContent(html, 'name', 'twitter:description');
  const canonical = canonicalHref(html);

  if (!ogTitle.trim()) issues.push('missing og:title');
  else if (norm(ogTitle) === norm(defaults.ogTitle)) {
    issues.push('og:title is the homepage title');
  }
  if (!ogDescription.trim()) issues.push('missing og:description');
  else if (norm(ogDescription) === norm(defaults.ogDescription)) {
    issues.push('og:description is the homepage description');
  }
  if (!ogUrl.trim()) issues.push('missing og:url');
  else if (defaults.ogUrl && normUrl(ogUrl) === normUrl(defaults.ogUrl)) {
    issues.push('og:url is the homepage URL');
  }
  if (twitterTitle && norm(twitterTitle) === norm(defaults.twitterTitle)) {
    issues.push('twitter:title is the homepage title');
  }
  if (
    twitterDescription &&
    norm(twitterDescription) === norm(defaults.twitterDescription)
  ) {
    issues.push('twitter:description is the homepage description');
  }
  if (ogUrl.trim() && canonical && normUrl(ogUrl) !== normUrl(canonical)) {
    issues.push(`og:url (${ogUrl}) does not match canonical (${canonical})`);
  }
  return issues;
}
