import { readFileSync, writeFileSync } from 'node:fs';
import { todayInLondon } from './lib/london-date.mjs';
import { readPublishedBlogPosts } from './lib/blog-posts.mjs';

const BASE_URL = 'https://livingwitharthritis.org.uk';
const SITEMAP_PATH = 'public/sitemap.xml';
const INDEX_PATH = 'public/sitemap-index.xml';
const OUTPUT_PATH = 'public/sitemap-articles.xml';

function requiredFile(path) {
  try {
    return readFileSync(path, 'utf8');
  } catch (error) {
    throw new Error(`Unable to read ${path}: ${error.message}`);
  }
}

const sitemap = requiredFile(SITEMAP_PATH);
if (!/<urlset\b/.test(sitemap)) throw new Error(`${SITEMAP_PATH} is not a URL sitemap.`);

const redirectSource = requiredFile('src/data/blogRedirects.ts');
const redirectedSlugs = new Set(
  [...redirectSource.matchAll(/"([^"]+)"\s*:\s*"[^"]+"/g)].map((match) => match[1]),
);
const noindex = JSON.parse(requiredFile('src/data/blog-noindex.json'));
const excludedSlugs = new Set([
  ...redirectedSlugs,
  ...(Array.isArray(noindex) ? noindex : []),
]);

const publishedSlugs = new Set(readPublishedBlogPosts().map((post) => post.slug));

const BUILD_DATE = todayInLondon();
if (!/^\d{4}-\d{2}-\d{2}$/.test(BUILD_DATE)) {
  throw new Error('article sitemap build date must be YYYY-MM-DD');
}

function withLastmod(entry) {
  if (/<lastmod>\s*\d{4}-\d{2}-\d{2}\s*<\/lastmod>/.test(entry)) return entry;
  // Never invent a lastmod from the build date: an honest sitemap omits it.
  return entry;
}

const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)]
  .map((match) => withLastmod(match[1]))
  .filter((entry) => {
    const loc = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
    if (!loc) return false;

    let url;
    try {
      url = new URL(loc);
    } catch {
      return false;
    }
    if (url.origin !== BASE_URL || url.search || url.hash) return false;

    const slug = url.pathname.match(/^\/blog\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/)?.[1];
    return Boolean(slug && publishedSlugs.has(slug) && !excludedSlugs.has(slug));
  });

if (!entries.length) throw new Error('No canonical article URLs found; refusing to write an empty article sitemap.');

const articleSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.map((entry) => `  <url>${entry.trim()}</url>`).join('\n')}
</urlset>
`;
writeFileSync(OUTPUT_PATH, articleSitemap);
const distOutputPath = 'dist/sitemap-articles.xml';
try {
  writeFileSync(distOutputPath, articleSitemap);
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

const index = requiredFile(INDEX_PATH);
if (!/<sitemapindex\b/.test(index)) throw new Error(`${INDEX_PATH} is not a sitemap index.`);
// sitemap.xml already lists these article URLs. Keep the file for image metadata
// checks, but do not advertise it from the index (that double-counted URLs).
const articleLoc = `${BASE_URL}/sitemap-articles.xml`;
const updatedIndex = index.replace(
  new RegExp(`\\s*<sitemap>\\s*<loc>${articleLoc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</loc>(?:\\s*<lastmod>[^<]*</lastmod>)?\\s*</sitemap>`, 'g'),
  '\n',
);
writeFileSync(INDEX_PATH, updatedIndex);
console.log(`[article-sitemap] Wrote ${entries.length} canonical article URLs (not listed in the sitemap index).`);
