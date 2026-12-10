import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { enrichSitemapImages } from '../enrich-sitemap-images.mjs';
import { buildJsonLd, headDataFor } from '../inject-canonicals.mjs';
import { finalizeTechnicalHead } from '../lib/technical-head.mjs';
import { parseFragment } from 'parse5';

const SITE = 'https://livingwitharthritis.org.uk';
const audit = resolve('scripts/audit-sitemap.mjs');
const html = (path, extra = '') => `<html><head><title>Unique guide ${path}</title><link rel="canonical" href="${SITE}${path}">${extra}</head><body><h1>Guide ${path}</h1></body></html>`;

const exactMetadata = JSON.parse(readFileSync(new URL('../../src/data/approvedSearchMetadataDec10.json', import.meta.url), 'utf8'));
test('approved search metadata survives static head normalization without changing headings or canonicals', () => {
  assert.equal(Object.keys(exactMetadata).length, 5);
  for (const [route, { title, description }] of Object.entries(exactMetadata)) {
    assert.ok(title.length <= 60 && description.length <= 155);
    const source = html(route, '<meta name="description" content="Previous description">');
    const final = finalizeTechnicalHead(source, route, { title: 'Previous title', description: 'Previous description' }, SITE);
    assert.equal(final.match(/<title>(.*?)<\/title>/g)?.length, 1);
    assert.ok(final.includes(`<title>${title}</title>`), route);
    assert.ok(final.includes(`<meta name="description" content="${description}" />`), route);
    assert.ok(final.includes(`<meta property="og:title" content="${title}" />`), route);
    assert.ok(final.includes(`<meta property="og:description" content="${description}" />`), route);
    assert.ok(final.includes(`<meta name="twitter:title" content="${title}" />`), route);
    assert.ok(final.includes(`<meta name="twitter:description" content="${description}" />`), route);
    assert.ok(final.includes(`<link rel="canonical" href="${SITE}${route}" />`), route);
    assert.ok(final.includes(`<h1>Guide ${route}</h1>`), route);
  }
});


test('blog archive is an indexable collection while unknown article slugs stay noindex', () => {
  const archive = headDataFor('/blog/archive');
  assert.equal(archive.noindex, false);
  assert.match(archive.bodyHtml, /href="\/blog\//);
  assert.doesNotMatch(archive.title, /Page not found/);
  assert.equal(headDataFor('/blog/__missing_article__').noindex, true);
});

test('sitemap audit fails on redirects, noindex, duplicate canonical and soft 404 responses', async () => {
  const root = mkdtempSync(join(tmpdir(), 'lwa-audit-'));
  mkdirSync(join(root, 'public'));
  writeFileSync(join(root, 'index.html'), '<title>Homepage</title><h1>Home</h1>');
  const server = createServer((req, res) => {
    // Response fixtures come only from this closed set, never raw request text.
    const path = ['/good', '/redirect', '/blocked', '/error', '/soft404',
      '/duplicate', '/meta-noindex', '/with-boot-hero'].find((route) => route === req.url) || '/unknown';
    res.setHeader('content-type', 'text/html');
    if (path === '/redirect') { res.writeHead(301, { location: '/good' }); res.end(); return; }
    if (path === '/blocked') res.setHeader('x-robots-tag', 'googlebot: noindex');
    if (path === '/error') { res.writeHead(500); res.end(); return; }
    if (path === '/soft404') { res.end('<title>Homepage</title><h1>Home</h1>'); return; }
    if (path === '/duplicate') { res.end(html(path, `<link rel="canonical" href="${SITE}${path}">`)); return; }
    if (path === '/meta-noindex') { res.end(html(path, '<meta content="noindex,follow" name="robots">')); return; }
    if (path === '/with-boot-hero') { res.end(`<title>Unique guide</title><link rel="canonical" href="${SITE}${path}"><div hidden><h1>Home</h1></div><article id="static-article"><h1>Actual route content</h1></article>`); return; }
    res.end(html(path));
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  async function run(paths, dist = '') {
    writeFileSync(join(root, 'public/sitemap.xml'), `<urlset>${paths.map((p) => `<url><loc>${SITE}${p}</loc></url>`).join('')}</urlset>`);
    const report = join(root, 'report.json');
    const child = spawn(process.execPath, [audit, base, '2', report], {
      cwd: root, stdio: 'ignore', env: { ...process.env, DIST_DIR: dist },
    });
    const code = await new Promise((r, reject) => { child.on('exit', r); child.on('error', reject); });
    return { code, report: JSON.parse(readFileSync(report, 'utf8')) };
  }
  try {
    const good = await run(['/good', '/with-boot-hero']);
    assert.equal(good.code, 0);
    const bad = await run(['/good', '/redirect', '/blocked', '/meta-noindex', '/duplicate', '/soft404', '/error']);
    assert.equal(bad.code, 1);
    assert.equal(bad.report.broken, 6);
    assert.deepEqual(new Set(bad.report.items.map((x) => x.reason)), new Set(['redirect', 'noindex-in-sitemap', 'multiple-canonicals', 'homepage-fallback', 'http-error']));
    assert.equal((await run([])).code, 1, 'empty sitemap must not pass');
    const dist = join(root, 'dist');
    for (const path of ['/good', '/meta-noindex']) {
      mkdirSync(join(dist, path), { recursive: true });
      writeFileSync(join(dist, path, 'index.html'), html(path, path === '/meta-noindex' ? '<meta name="robots" content="noindex">' : ''));
    }
    assert.equal((await run(['/good'], dist)).code, 0);
    const staticBad = await run(['/good', '/meta-noindex', '/missing'], dist);
    assert.equal(staticBad.code, 1);
    assert.deepEqual(new Set(staticBad.report.items.map((x) => x.reason)), new Set(['noindex-in-sitemap', 'missing-build-page']));
  } finally {
    await new Promise((r) => server.close(r));
    rmSync(root, { recursive: true, force: true });
  }
});

test('image sitemap uses only existing mapped covers and is safe to regenerate', () => {
  const root = mkdtempSync(join(tmpdir(), 'lwa-images-'));
  mkdirSync(join(root, 'openverse'));
  writeFileSync(join(root, 'openverse/knee-exercise.webp'), 'fixture');
  const xml = `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE}/blog/knee-guide</loc></url><url><loc>${SITE}/about</loc></url></urlset>`;
  try {
    const covers = { 'knee-guide': 'knee-exercise.webp' };
    const result = enrichSitemapImages(xml, covers, root);
    assert.equal(result.count, 1);
    assert.match(result.xml, /xmlns:image=/);
    assert.match(result.xml, /<image:loc>https:\/\/livingwitharthritis.org.uk\/openverse\/knee-exercise.webp/);
    assert.equal(enrichSitemapImages(result.xml, covers, root).xml, result.xml);
    assert.equal(enrichSitemapImages(xml, { 'knee-guide': '../outside.webp' }, root).count, 0);
    assert.throws(() => enrichSitemapImages(xml, { 'knee-guide': 'missing.webp' }, root), /Missing mapped cover/);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('employment rights and benefits FAQs do not identify readers as medical patients', () => {
  const routes = [
    '/faq/arthritis-employment-rights-uk', '/faq/arthritis-disability-benefits-uk',
    '/faq/is-arthritis-a-disability', '/faq/what-benefits-can-you-get-for-arthritis',
  ];
  for (const route of [...routes, '/faq/can-arthritis-cause-fatigue']) {
    const url = SITE + route;
    const graph = parseFragment(buildJsonLd(route, url, headDataFor(route))).childNodes
      .filter((node) => node.nodeName === 'script')
      .map((node) => JSON.parse(node.childNodes[0].value));
    const page = graph.find((node) => node['@id'] === `${url}#webpage`);
    const medical = !routes.includes(route);
    assert.equal(page['@type'], medical ? 'MedicalWebPage' : 'WebPage', route);
    assert.equal(page.audience?.['@type'], medical ? 'MedicalAudience' : undefined, route);
    assert.ok(graph.some((node) => node['@type'] === 'BreadcrumbList'), route);
    assert.ok(graph.some((node) => node['@type'] === 'FAQPage'), route);
  }
});
