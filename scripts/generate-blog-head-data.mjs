#!/usr/bin/env node
/**
 * Generates scripts/blog-head-data.json — one head-data entry per published
 * blog article, in the same shape as scripts/ai-head-data.json.
 *
 * Why: most AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot,
 * CCBot) and the first Googlebot pass do NOT execute JavaScript, so the
 * react-helmet titles on /blog/* were invisible — every blog URL shipped
 * the generic homepage shell. scripts/inject-canonicals.mjs merges this
 * file into the static per-route HTML it writes at postbuild.
 *
 * Content is NOT invented: title, excerpt/direct_answer, dates and the
 * reviewed article body all come from the already-reviewed blog_articles
 * rows. The body is required so inject-canonicals can put unique article
 * HTML in the first response (Google Soft 404s on empty SPA shells).
 * If the fetch fails the previous JSON is preserved rather than emptied.
 *
 * Social / share preview:
 *   - Page titles prefer the full article title when meta_title was hard-clipped
 *     mid-phrase (e.g. "Supporting a Partner With").
 *   - ogImage is resolved from src/data/blog-cover-map.generated.json →
 *     https://livingwitharthritis.org.uk/openverse/<file>, falling back to
 *     /og/landing-share.png only when no cover exists (real landing photo, never the red icon).
 *
 * Lightweight refresh (no full vite build) when dist/ already exists:
 *   node scripts/generate-blog-head-data.mjs && node scripts/inject-canonicals.mjs
 * Lovable publish / production deploy is still required for live crawlers.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { readPublishedBlogPosts } from './lib/blog-posts.mjs';
import { resolveInternalHref } from './lib/internal-href.mjs';
import { relatedBlogPosts } from '../src/lib/relatedBlogPosts.mjs';
import { stripTags } from './lib/strip-tags.mjs';
import { htmlToPlainText } from '../src/lib/plainText.mjs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fitSeoDescription, fitSeoTitle } from '../src/lib/technicalSeo.mjs';

/**
 * FAQ schema answers must be the exact visible section text. Markdown
 * links render as their label, citation brackets such as [1, 2] stay
 * visible, and list markers / image tags are not visible words.
 */
export function faqAnswerText(raw, markdown = true) {
  let text = String(raw ?? '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
  if (markdown) {
    text = text
      .replace(/<[^>]+>/g, ' ')
      .replace(/^\s*[-*+]\s+/gm, '')
      .replace(/[*_`>#]/g, '');
  }
  return text.replace(/\s+/g, ' ').trim();
}

export function extractBlogFaqs(content) {
    if (!content) return [];
    const body = String(content).replace(/\\n/g, '\n');
    const isHtml = body.trim().startsWith('<');
    const pairs = [];
    if (isHtml) {
      const re = /<h[23][^>]*>([\s\S]*?)<\/h[23]>([\s\S]*?)(?=<h[23][^>]*>|$)/gi;
      let m;
      while ((m = re.exec(body)) !== null) {
        const q = htmlToPlainText(m[1]);
        const a = faqAnswerText(htmlToPlainText(m[2].split(/<p class="article-disclaimer">/i, 1)[0]), false);
        // class="q-heading" marks search-question body subheadings, not FAQs.
        if (/^<h[23][^>]*\bq-heading\b/i.test(m[0])) continue;
        if (q.endsWith('?') && a.length > 30) pairs.push({ q, a });
        if (pairs.length >= 6) break;
      }
      return pairs;
    }
    const re = /^#{2,3}\s+(.+\?)\s*$/gm;
    let m;
    while ((m = re.exec(body)) !== null) {
      const q = m[1].trim();
      const rest = body.slice(m.index + m[0].length);
      const a = faqAnswerText(rest.split(/^#{1,3}\s+/m)[0]);
      if (a.length > 30) pairs.push({ q, a });
      if (pairs.length >= 6) break;
    }
    return pairs;
  }

const OUT = resolve('scripts/blog-head-data.json');
const COVER_MAP_PATH = resolve('src/data/blog-cover-map.generated.json');
const SITE = 'https://livingwitharthritis.org.uk';
const BRAND = 'Living With Arthritis';
const DEFAULT_OG_IMAGE = `${SITE}/og/landing-share.png`;
const TOPICS = {
  exercise: ['exercise', 'exercises', 'exercise guides'],
  nutrition: ['nutrition', 'diet'],
  lifestyle: ['lifestyle', 'living well', 'family & relationships', 'finances & benefits', 'work & career', 'travel', 'social & leisure', 'weather & season', 'sleep', 'older adults', 'young adults'],
  health: ['health', 'symptoms', 'conditions', 'inflammatory', 'expert q&a'],
  'mental-health': ['mental health'], supplements: ['supplements'],
  treatment: ['treatment', 'treatments', 'treatment guides', 'surgery & recovery'],
  frailty: ['frailty', 'prevention & longevity'],
};
export function categoryKey(category) {
  const label = String(category || '').trim().toLowerCase();
  return Object.entries(TOPICS).find(([key, aliases]) => key === label || aliases.includes(label))?.[0];
}

export function clipText(text, max) {
  const value = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (value.length <= max) return value;
  // Always stop on a word. The old fallback kept a mid-word slice when the
  // last space sat early (live snippets such as "show and don").
  const cut = value.slice(0, max - 1);
  const boundary = cut.lastIndexOf(' ');
  const base = boundary >= 1 ? cut.slice(0, boundary) : cut;
  return `${base.replace(/[\s,;:.-]+$/, '')}…`;
}

/**
 * Many rows have meta_title hard-clipped mid-phrase ("Supporting a Partner With")
 * while `title` still holds the full headline. Prefer the full title in that case.
 */
export function looksTruncatedMeta(meta, title) {
  const m = String(meta ?? '').trim();
  const t = String(title ?? '').trim();
  if (!m) return true;
  if (!t) return false;
  // A meta_title carrying the full brand suffix is intentionally complete,
  // never a mid-phrase clip.
  if (m.endsWith(` | ${BRAND}`)) return false;
  // A complete meta_title that already fits the 60-character limit is the
  // search title, even when it is a shorter form of a long headline.
  if (m.length <= 60 && t.length > 60 && !m.endsWith('…')
    && !/\s(?:a|an|and|as|at|by|for|from|in|into|of|on|or|the|to|vs|with|without|your|&)$/i.test(m)) return false;
  // meta is a strict shorter prefix of the full title (common DB / CMS clip)
  if (t.startsWith(m) && t.length > m.length + 3) return true;
  // Suspiciously short vs title, no terminal punctuation
  if (m.length < 40 && t.length > m.length + 10 && !/[.?!):]$/.test(m)) return true;
  // ~60-char hard clip mid-word / mid-phrase
  // A clip that stops on a function word ("… for", "… with the").
  if (t.length > m.length && /\s(?:a|an|and|as|at|by|for|from|in|into|of|on|or|the|to|vs|with|without|your|&)$/i.test(m)) {
    return true;
  }
  return false;
}

export function pickHeadline(row) {
  const title = String(row?.title ?? '').trim();
  const meta = String(row?.meta_title ?? '').trim();
  if (meta && !looksTruncatedMeta(meta, title)) return meta;
  return title || meta;
}

/**
 * Brand-style <title> / og:title. Prefer full headline + brand when the
 * headline is a normal length; never chop mid-phrase like
 * "Supporting a Partner With | …".
 */
export function buildPageTitle(headline) {
  // "Headline | Living With Arthritis" when it fits in 60 characters, else the
  // headline alone, shortened at a clause break (see technicalSeo.mjs).
  return fitSeoTitle(headline);
}

export function loadCoverMap(path = COVER_MAP_PATH) {
  if (!existsSync(path)) return {};
  try {
    const raw = JSON.parse(readFileSync(path, 'utf8'));
    return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  } catch {
    return {};
  }
}

/**
 * Absolute og:image for a blog post. Cover map wins for social previews;
 * article.image_url is used when present; else homepage banner fallback.
 */
export function resolveOgImage(slug, imageUrl, coverMap = {}) {
  const file = coverMap?.[slug];
  if (file) return `${SITE}/openverse/${String(file).replace(/^\//, '')}`;

  const img = String(imageUrl ?? '').trim();
  if (img) {
    if (/^https?:\/\//i.test(img)) return img;
    if (img.startsWith('/')) return `${SITE}${img}`;
    return `${SITE}/openverse/${img}`;
  }

  return DEFAULT_OG_IMAGE;
}

/**
 * Every published guide from the single source of truth
 * (src/content/blog/posts/<slug>.json). image_url is derived from `cover`.
 */
function loadLocalStaticArticles() {
  return readPublishedBlogPosts()
    .filter((row) => row?.slug && row?.title)
    .map((row) => ({ ...row, image_url: row.cover ? `/openverse/${row.cover}` : null }));
}

export function buildEntry(row, extractFaqs, coverMap) {
  const answer = row.direct_answer || row.excerpt || '';
  const description = row.meta_description || row.excerpt || row.direct_answer || '';
  const headline = pickHeadline(row);
  if (!headline || !description) return null;

  const entry = {
    title: buildPageTitle(headline),
    description: fitSeoDescription(clipText(description, 158)),
    question: row.title,
    answer: answer ? clipText(answer, 600) : undefined,
    breadcrumb: headline,
    ...(row.slug === "lwa-archive-gout-causes-symptoms-and-treatment" ? { illustratedStandfirst: "<p>A UK guide to spotting a gout flare, getting the right treatment and making a plan for the days between attacks.</p><figure><img src=\"/openverse/gout-flare-big-toe-illustration.webp\" alt=\"Illustration of a foot with the big toe joint glowing red to show a painful gout flare.\" width=\"1672\" height=\"941\" loading=\"eager\" decoding=\"async\" class=\"w-full h-auto rounded-xl\"></figure>" } : {}),
    about: row.category || undefined,
    updatedAt: String(row.updated_at || row.date || '').slice(0, 10) || undefined,
    ogImage: resolveOgImage(row.slug, row.image_url, coverMap),
    article: {
      slug: row.slug,
      title: row.title,
      excerpt: row.excerpt ?? '',
      content: row.content ?? '',
      date: row.date,
      category: row.category,
      image_url: row.image_url ?? null,
      // Cover file name, so the article page can show its cover without
      // downloading the slug → cover map for every guide.
      cover: row.cover ?? null,
      meta_title: row.meta_title ?? null,
      meta_description: row.meta_description ?? null,
      keywords: row.keywords ?? null,
      author: row.author ?? null,
      author_credentials: row.author_credentials ?? null,
      ...(row.editorial_review_note ? { editorial_review_note: row.editorial_review_note } : {}),
      reviewed_by: row.reviewed_by ?? null,
      reviewer_credentials: row.reviewer_credentials ?? null,
      is_published: true,
      display_order: row.display_order ?? 0,
      updated_at: row.updated_at ?? null,
      ...(row.last_reviewed ? { last_reviewed: row.last_reviewed } : {}),
      ...(row.next_review ? { next_review: row.next_review } : {}),
      direct_answer: row.direct_answer ?? null,
      ...(Array.isArray(row.key_takeaways) && row.key_takeaways.length ? { key_takeaways: row.key_takeaways } : {}),
      citations: row.citations ?? null,
    },
  };

  if (typeof extractFaqs === 'function') {
    // The static body moves the direct-answer paragraph up into the Quick
    // Answer box, so a FAQ answer starting with that exact paragraph is no
    // longer contiguous visible text under its heading. Drop the duplicated
    // prefix so the schema answer matches the visible section remainder.
    const direct = String(row.direct_answer ?? '').replace(/\s+/g, ' ').trim();
    const faqs = extractFaqs(row.content)
      .map((f) => (direct && f.a.startsWith(direct)
        ? { ...f, a: f.a.slice(direct.length).trim() }
        : f))
      .filter((f) => f.a.length > 30);
    // One pair is enough: the runtime renders a lone FAQ visibly too, so
    // the static FAQPage must carry it for visible/schema parity.
    if (faqs.length >= 1) entry.faqs = faqs;
  }
  return entry;
}

function loadRowsFromLocalJson() {
  // Catalog is source of truth: one entry per published guide file, nothing
  // carried over from a previous run (so removed guides cannot linger).
  return loadLocalStaticArticles();
}

async function main() {
  // local JSON only — never fetch a remote CMS
  const rows = loadRowsFromLocalJson();
  const coverMap = loadCoverMap();

  const redirectSrc = readFileSync(resolve('src/data/blogRedirects.ts'), 'utf8');
  const redirectSlugs = new Set(
    [...redirectSrc.matchAll(/"([^"]+)"\s*:\s*"[^"]+"/g)].map((m) => m[1]),
  );


  const peerCatalog = rows.filter(p => !redirectSlugs.has(p.slug) && resolveInternalHref(`/blog/${p.slug}`) === `/blog/${p.slug}`);
  const data = {};
  const journey = JSON.parse(readFileSync(new URL('../src/data/readerJourneyLinks.json', import.meta.url), 'utf8'));
  for (const row of rows) {
    if (!row.slug || redirectSlugs.has(row.slug)) continue;
    const entry = buildEntry(row, extractBlogFaqs, coverMap);
    if (entry) {
      // Link every article back into its existing topic and to nearby guides.
      // All destinations come from the same published inventory, never guessed slugs.
      // An unmapped category must not match every other unmapped category.
      const topic = categoryKey(row.category);
      const peers = relatedBlogPosts(row, peerCatalog);
      const intent = journey[`/blog/${row.slug}`];
      entry.relatedLinks = Array.isArray(intent) && intent.length
        ? intent.filter((link) => link.href && link.title).map((link) => ({ path: link.href, title: link.title }))
        : [{ path: '/blog/archive', title: 'Browse all arthritis guides' },
        ...(topic ? [{ path: `/blog/category/${topic}`, title: `${row.category} guides` }] : [])];
      // Curated journeys keep their useful hub/tool links and gain article peers.
      entry.relatedLinks.push(...peers.map(post => ({ path: `/blog/${post.slug}`, title: post.title }))); 
      const seenPaths = new Set();
      entry.relatedLinks = entry.relatedLinks
        .map((link) => ({ ...link, path: resolveInternalHref(link.path) }))
        .filter((link) => !seenPaths.has(link.path) && seenPaths.add(link.path));
      data[`/blog/${row.slug}`] = entry;
    }
  }

  writeFileSync(OUT, `${JSON.stringify(data, null, 2)}\n`);
  const withContent = Object.values(data).filter((e) => e?.article?.content).length;
  const fromCover = Object.values(data).filter(
    (e) => e?.ogImage && e.ogImage.includes('/openverse/'),
  ).length;
  const fallbackOg = Object.values(data).filter((e) => e?.ogImage === DEFAULT_OG_IMAGE).length;
  console.log(
    `[blog-head-data] local JSON only — ${Object.keys(data).length} entries, ${withContent} with article content, ${fromCover} ogImage from cover map, ${fallbackOg} fallback /og/landing-share.png`,
  );
}

function isDirectRun() {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    return fileURLToPath(import.meta.url) === resolve(entry);
  } catch {
    return /generate-blog-head-data\.mjs$/.test(entry);
  }
}

if (isDirectRun()) {
  main();
}
