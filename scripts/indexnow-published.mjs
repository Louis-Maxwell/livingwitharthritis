/** The existing IndexNow sender, gated by a matching production build identity. */
import { execFileSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ORIGIN, sitemapUrls, submitUrls } from './indexnow-ping.mjs';

/** URLs added since the parent commit, or still present with a different lastmod. */
export function changedSitemapPaths(previousXml, currentXml) {
  const dates = (xml) => {
    const map = new Map();
    if (!xml) return map;
    for (const block of xml.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/g)) {
      const loc = block[1].match(/<loc>\s*([^<]+)\s*<\/loc>/)?.[1]?.trim().replace(/&amp;/g, '&');
      const modified = block[1].match(/<lastmod>\s*([^<]+)\s*<\/lastmod>/)?.[1]?.trim() || '';
      if (!loc) continue;
      try {
        const url = new URL(loc);
        if (url.origin !== ORIGIN || url.search || url.hash) continue;
        const path = url.pathname.replace(/\/$/, '') || '/';
        map.set(path, modified);
      } catch { /* Ignore a malformed location. */ }
    }
    return map;
  };
  const previous = dates(previousXml);
  const current = dates(currentXml);
  return [...current.keys()].filter((path) => previous.get(path) !== current.get(path)).sort();
}

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 5 * 1024 * 1024 }).trim();
const summary = (text) => {
  console.log(text);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, text + '\n');
};

/** Only explicitly changed published blog sources and modification-ledger entries. No blanket resubmit. */
export function changedPaths(files, readCurrent, readPrevious) {
  const paths = new Set();
  for (const file of files) {
    if (/^src\/content\/blog\/posts\/[a-z0-9-]+\.json$/.test(file)) {
      const post = readCurrent(file);
      if (post && post.is_published !== false && /^[a-z0-9-]+$/.test(post.slug || '')) paths.add(`/blog/${post.slug}`);
    }
  }
  const ledger = 'src/data/content-modifications.json';
  if (files.includes(ledger)) {
    const current = readCurrent(ledger) || {};
    const previous = readPrevious(ledger) || {};
    for (const [path, entry] of Object.entries(current)) {
      if (/^\/[a-z0-9/-]+$/.test(path) && !path.includes('//') && JSON.stringify(entry) !== JSON.stringify(previous[path])) paths.add(path);
    }
  }
  return [...paths].sort();
}

/** Accept only the build meta or the production host's exact asset stamp.
 * The host can build without Git metadata, so the meta alone is not always present.
 * Never infer publication from an arbitrary commit-looking string in page content.
 */
export function publishedRevisions(html) {
  const attribute = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*["']([^"']*)["']`, 'i'))?.[1];
  const metas = [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map(([tag]) => tag)
    .filter(tag => attribute(tag, 'name')?.toLowerCase() === 'lwa-build-revision');
  const hostStamps = [...html.matchAll(/<script\b[^>]*>/gi)]
    .map(([tag]) => tag)
    .filter(tag => /^\/__l5e\/events(?:\.[a-f0-9]{16})?\.js$/.test(attribute(tag, 'src') || ''));
  const revisions = metas.map(tag => attribute(tag, 'content'));
  for (const tag of hostStamps) {
    if (attribute(tag, 'data-artifact-kind') !== 'dwl_content_hash' || !/^[a-f0-9]{64}$/.test(attribute(tag, 'data-artifact-id') || '')) return [];
    revisions.push(attribute(tag, 'data-commit-sha'));
  }
  return revisions.length && revisions.every(value => /^[a-f0-9]{40}$/.test(value || '')) ? revisions : [];
}

export function pageIsPublished(html, url, revision) {
  const canonical = [...html.matchAll(/<link\b[^>]*>/gi)].find(([tag]) => /\brel=["']canonical["']/i.test(tag))?.[0];
  const href = canonical?.match(/\bhref=["']([^"']+)["']/i)?.[1];
  const blocked = [...html.matchAll(/<meta\b[^>]*>/gi)].some(([tag]) => /\bname=["'](?:robots|bingbot)["']/i.test(tag) && /\bcontent=["'][^"']*noindex/i.test(tag));
  const revisions = publishedRevisions(html);
  return href === url && !blocked && revisions.length > 0 && revisions.every(value => value === revision);
}

/** Explicit opt-out: a commit message carrying [skip-indexnow] still verifies publication but never submits. */
export function skipIndexNowRequested(message) {
  return /\[skip-indexnow\]/i.test(message || '');
}

export async function verifyPublication(revision, urls, request = fetch) {
  if (!/^[a-f0-9]{40}$/.test(revision)) throw new Error('Expected revision must be a full Git SHA');
  const marker = await request(`${ORIGIN}/?revision=${revision}`, { redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(15000) });
  if (!marker.ok || !pageIsPublished(await marker.text(), `${ORIGIN}/`, revision)) return false;
  const sitemap = await request(`${ORIGIN}/sitemap.xml`, { redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(15000) });
  if (!sitemap.ok) return false;
  const canonicalUrls = new Set(sitemapUrls(await sitemap.text()));
  for (const url of urls) {
    if (!canonicalUrls.has(url)) return false;
    const page = await request(url, { redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(15000) });
    if (!page.ok || /noindex/i.test(page.headers.get('x-robots-tag') || '') || !pageIsPublished(await page.text(), url, revision)) return false;
  }
  return true;
}

async function main() {
  const revision = process.env.EXPECTED_REVISION || git('rev-parse', 'HEAD');
  if (!/^[a-f0-9]{40}$/.test(revision) || revision !== git('rev-parse', 'HEAD')) throw new Error('Checkout does not match expected revision');
  const files = git('diff', '--name-only', `${revision}^`, revision).split('\n').filter(Boolean);
  const readAt = (ref, file) => { try { return JSON.parse(git('show', `${ref}:${file}`)); } catch { return null; } };
  const readText = (ref, file) => { try { return git('show', `${ref}:${file}`); } catch { return ''; } };
  const paths = [...new Set([
    ...changedPaths(files, file => readAt(revision, file), file => readAt(`${revision}^`, file)),
    ...['public/sitemap.xml', 'public/sitemap-articles.xml'].filter((file) => files.includes(file)).flatMap((file) => changedSitemapPaths(readText(`${revision}^`, file), readText(revision, file))),
  ])].sort();
  if (!paths.length) return summary('## IndexNow: no updated or newly published URLs to notify.');
  if (paths.length > 50) throw new Error('More than 50 changed URLs: review the batch before submitting (IndexNow batch cap)');
  const urls = paths.map(path => ORIGIN + path);
  if (process.env.INDEXNOW !== '1') return summary(`## IndexNow dry run: ${urls.length} changed URLs. No submission.\n${urls.join('\n')}`);
  const skip = skipIndexNowRequested(git('log', '-1', '--format=%B', revision));
  const maxWait = Number(process.env.PUBLICATION_WAIT_SECONDS || 1200);
  if (!Number.isFinite(maxWait) || maxWait < 0 || maxWait > 1200) throw new Error('Publication wait must be 0 to 1200 seconds');
  const deadline = Date.now() + maxWait * 1000;
  do {
    let published = false;
    try {
      published = await verifyPublication(revision, urls);
    } catch (error) { console.log(`[publication check] ${error.message}`); }
    if (published && skip) {
      return summary(`## IndexNow SKIPPED by [skip-indexnow] marker: publication of ${revision} verified, ${urls.length} candidate URL(s) NOT submitted.\n${urls.join('\n')}`);
    }
    if (published) {
      // Submit only once. An uncertain network response must not cause automatic retries.
      const statuses = await submitUrls(urls);
      return summary(`## IndexNow: ${urls.length} changed, live canonical URLs accepted for processing.\nRevision: ${revision}\nHTTP: ${statuses.join(', ')}\nThis is not a claim of indexing, rankings or visits.\n${urls.join('\n')}`);
    }
    if (Date.now() >= deadline) break;
    await new Promise(done => setTimeout(done, Math.min(60000, deadline - Date.now())));
  } while (Date.now() <= deadline);
  summary(`## IndexNow NOT SENT${skip ? ' (skip marker set)' : ''}: production publication of ${revision} was not verified within the bounded wait.\nRe-run Publish readiness after publication. No unpublished URLs were announced.`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) main().catch(error => { console.error(error.message); process.exitCode = 1; });
