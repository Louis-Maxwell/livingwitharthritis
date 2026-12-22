#!/usr/bin/env node
/**
 * Runtime / prerender JSON-LD validator.
 *
 * Modes:
 *   1) DIST_DIR=dist  — read prerendered HTML from disk (preferred in CI;
 *      no local server, no Puppeteer, completes in seconds).
 *   2) BASE_URL=…     — load each route in Puppeteer (dev / live preview).
 *
 * Usage:
 *   DIST_DIR=dist node scripts/validate-jsonld.mjs
 *   BASE_URL=http://localhost:4173 node scripts/validate-jsonld.mjs
 *   BASE_URL=https://livingwitharthritis.org.uk node scripts/validate-jsonld.mjs
 */
import fs from 'fs';
import { writeFileAtomicSync } from './lib/atomic-write.mjs';
import { execSync } from 'child_process';
import { join, resolve } from 'path';
import { tmpdir } from 'os';

import { routeFile } from './lib/route-words.mjs';
const DIST_DIR = process.env.DIST_DIR ? resolve(process.env.DIST_DIR) : '';
const BASE_URL = (process.env.BASE_URL || process.env.SITE_URL || 'http://localhost:8080').replace(/\/$/, '');
const PROD_HOST = 'https://livingwitharthritis.org.uk';
const REPORT_DIR = process.env.JSONLD_REPORT_DIR || fs.mkdtempSync(join(tmpdir(), 'livingwitharthritis-jsonld-'));

const routes = execSync("grep -oE '<loc>[^<]+</loc>' public/sitemap.xml | sed 's|</*loc>||g'", { encoding: 'utf8' })
  .trim().split('\n').map(u => u.replace(PROD_HOST, '') || '/')
  // Non-HTML assets (PDFs and similar) carry no JSON-LD; they are validated by
  // the built-site audit's asset branch instead.
  .filter(u => !/\.(?!html$)[a-z0-9]{2,5}$/i.test(u));
// Do not force /product/* into the audit: affiliate SKU shells are intentionally
// omitted from sitemap + prerender (crawl-budget growth lever). Routes come from
// sitemap.xml only so DIST_DIR mode never fails on missing product HTML.

const REQUIRED = {
  Product: ['name', 'image', 'offers', 'brand', ['sku','gtin','mpn']],
  Article: ['headline', 'author', 'datePublished', 'image'],
  NewsArticle: ['headline', 'author', 'datePublished', 'image'],
  BlogPosting: ['headline', 'author', 'datePublished', 'image'],
  MedicalWebPage: [['name','headline']],
  WebPage: [['name','headline']],
  CollectionPage: [['name','headline']],
  Organization: ['name', 'url'],
  MedicalOrganization: ['name', 'url'],
  NGO: ['name', 'url'],
  NonprofitOrganization: ['name', 'url'],
  WebSite: ['name', 'url'],
  BreadcrumbList: ['itemListElement'],
  FAQPage: ['mainEntity'],
  HowTo: ['name', 'step'],
  ItemList: ['itemListElement'],
  MedicalCondition: ['name'],
};

function checkRequired(item, type) {
  const required = REQUIRED[type];
  if (!required) return [];
  const missing = [];
  for (const f of required) {
    if (Array.isArray(f)) {
      if (!f.some(k => item[k] != null)) missing.push(`one of (${f.join('|')})`);
    } else if (item[f] == null) {
      missing.push(f);
    }
  }
  return missing;
}

function extractLdJsonBlocks(html) {
  const blocks = [];
  const re = /<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    blocks.push(m[1].trim());
  }
  // Also match type attribute after other attrs in alternate order already covered;
  // handle type without quotes rarely used — skip.
  return blocks;
}

function routeToDistFile(route) {
  return routeFile(route || '/', DIST_DIR);
}

const BANNED_TYPES = new Set(['LocalBusiness', 'MedicalOrganization', 'MedicalBusiness']);
const PAGE_TYPES = ['WebPage', 'MedicalWebPage', 'AboutPage'];
const DATE_FIELDS = ['datePublished', 'dateModified', 'lastReviewed', 'foundingDate'];
const TODAY = new Date().toISOString().slice(0, 10);

function validDate(value) {
  // schema.org Date allows month precision (YYYY-MM) as well as full dates.
  if (/^\d{4}-(0[1-9]|1[0-2])$/.test(String(value))) return true;
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value));
  if (!m) return false;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3];
}

function validateBlocks(rawBlocks, entry) {
  const topLevelCounts = {};
  const articleIds = new Set();
  const fail = (message) => entry.errors.push({ kind: 'schema', message });

  // Recurse through @graph and nested nodes: publisher/author/reviewer
  // defects (a second MedicalOrganization entity, an invalid review date)
  // live nested, where a top-level-only check never sees them.
  const visit = (item, topLevel) => {
    if (Array.isArray(item)) { item.forEach((x) => visit(x, topLevel)); return; }
    if (!item || typeof item !== 'object') return;
    const types = (Array.isArray(item['@type']) ? item['@type'] : [item['@type']]).filter(Boolean);
    for (const type of types) {
      if (BANNED_TYPES.has(type)) fail(`banned @type ${type} (Organization #organization is the single charity entity)`);
    }
    if (topLevel && types.length) {
      for (const type of [...types, ...(types.some((x) => PAGE_TYPES.includes(x)) ? ['(page)'] : [])]) {
        topLevelCounts[type] = (topLevelCounts[type] || 0) + 1;
      }
      if (types.some((x) => ['Article', 'BlogPosting', 'NewsArticle'].includes(x)) && item['@id']) {
        if (articleIds.has(item['@id'])) fail(`duplicate Article @id ${item['@id']}`);
        articleIds.add(item['@id']);
      }
    }
    for (const field of DATE_FIELDS) {
      if (item[field] == null) continue;
      if (!validDate(item[field])) fail(`invalid ${field}: ${item[field]}`);
      else if (String(item[field]).slice(0, 10) > TODAY) fail(`future ${field}: ${item[field]}`);
    }
    if (item.datePublished && item.dateModified && validDate(item.datePublished) && validDate(item.dateModified)
        && String(item.dateModified).slice(0, 10) < String(item.datePublished).slice(0, 10)) {
      fail(`dateModified ${item.dateModified} before datePublished ${item.datePublished}`);
    }
    if (types.includes('FAQPage')) {
      const questions = Array.isArray(item.mainEntity) ? item.mainEntity : [];
      if (!questions.length) fail('FAQPage with no mainEntity questions');
      const seen = new Set();
      for (const q of questions) {
        const name = String(q?.name || '').trim();
        if (!name) fail('FAQPage question with no name');
        if (seen.has(name.toLowerCase())) fail(`duplicate FAQPage question: ${name}`);
        seen.add(name.toLowerCase());
        if (!String(q?.acceptedAnswer?.text || '').trim()) fail(`FAQPage question with no answer text: ${name}`);
      }
    }
    if (Array.isArray(item.sameAs)) {
      if (new Set(item.sameAs).size !== item.sameAs.length) fail('duplicate sameAs URL');
      for (const url of item.sameAs) {
        if (!/^https:\/\//.test(String(url)) || /\[your-handle\]|placeholder/i.test(String(url))) {
          fail(`sameAs is not a verified https profile URL: ${url}`);
        }
      }
    }
    for (const value of Object.values(item)) {
      if (typeof value === 'string' && value.includes('Living With Arthritis UK')) {
        fail('brand must be "Living With Arthritis", never with "UK" appended');
      } else if (value && typeof value === 'object') visit(value, false);
    }
  };

  for (const raw of rawBlocks) {
    let parsed;
    try { parsed = JSON.parse(raw); }
    catch (e) {
      entry.errors.push({ kind: 'parse', message: e.message, snippet: raw.slice(0, 200) });
      continue;
    }
    if (!parsed || typeof parsed !== 'object' || (Object.keys(parsed).length === 0)) {
      fail('empty JSON-LD block');
      continue;
    }
    const items = Array.isArray(parsed) ? parsed : [parsed];
    for (const item of items) {
      if (!item || typeof item !== 'object') continue;
      const graph = Array.isArray(item['@graph']) ? item['@graph'] : [item];
      for (const node of graph) {
        const types = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
        const summary = { type: types.filter(Boolean).join('+') || '(missing @type)', missing: [] };
        if (!item['@context'] && !node['@context']) summary.missing.push('@context');
        for (const t of types) {
          if (!t) continue;
          const miss = checkRequired(node, t);
          if (miss.length) summary.missing.push(...miss.map(x => `${t}.${x}`));
        }
        if (types.includes('BreadcrumbList') && Array.isArray(node.itemListElement)) {
          node.itemListElement.forEach((el, i) => {
            if (!el || !String(el.name || '').trim()) summary.missing.push(`BreadcrumbList.itemListElement[${i}].name`);
            if (!el || !String(el.item || '').trim()) summary.missing.push(`BreadcrumbList.itemListElement[${i}].item`);
          });
        }
        entry.blocks.push(summary);
        if (summary.missing.length) entry.warnings.push(summary);
        visit(node, true);
      }
    }
  }
  for (const type of ['FAQPage', 'BreadcrumbList', 'WebSite', '(page)']) {
    if ((topLevelCounts[type] || 0) > 1) fail(`duplicate top-level ${type} x${topLevelCounts[type]}`);
  }
  // The charity is a single NonprofitOrganization entity (#organization);
  // a second top-level Organization/NGO/NonprofitOrganization definition
  // (not an @id reference) splits it, and the legacy NGO/Organization
  // typing must not return.
  const orgDefinitions = (topLevelCounts.Organization || 0) + (topLevelCounts.NGO || 0) + (topLevelCounts.NonprofitOrganization || 0);
  if (orgDefinitions > 1) fail(`duplicate top-level organization definition x${orgDefinitions}`);
  if ((topLevelCounts.NGO || 0) > 0) fail('top-level NGO must be the single NonprofitOrganization entity');
  if ((topLevelCounts.Organization || 0) > 0) fail('top-level Organization must be the single NonprofitOrganization entity');
}

async function loadPuppeteer() {
  try {
    const m = await import('puppeteer');
    return m.default;
  } catch {
    console.log('Installing puppeteer...');
    execSync('bun add -d puppeteer', { stdio: 'inherit' });
    const m = await import('puppeteer');
    return m.default;
  }
}

const report = [];
const modeLabel = DIST_DIR ? `DIST_DIR=${DIST_DIR}` : `BASE_URL=${BASE_URL}`;
console.log(`JSON-LD validate mode: ${modeLabel} (${routes.length} routes)`);

if (DIST_DIR) {
  if (!fs.existsSync(DIST_DIR)) {
    console.error(`✗ DIST_DIR does not exist: ${DIST_DIR}`);
    process.exit(1);
  }
  for (const route of routes) {
    const entry = { route, url: `file://${route}`, blocks: [], errors: [], warnings: [] };
    const file = routeToDistFile(route);
    if (!file) {
      entry.errors.push({ kind: 'load', message: `no prerendered HTML under ${DIST_DIR} for ${route}` });
    } else {
      try {
        const html = fs.readFileSync(file, 'utf8');
        validateBlocks(extractLdJsonBlocks(html), entry);
      } catch (e) {
        entry.errors.push({ kind: 'load', message: e.message });
      }
    }
    report.push(entry);
    const flag = entry.errors.length ? 'ERR' : entry.warnings.length ? 'WARN' : 'OK';
    console.log(`[${flag}] ${route} — ${entry.blocks.length} blocks, ${entry.errors.length} errors, ${entry.warnings.length} warnings`);
  }
} else {
  const puppeteer = await loadPuppeteer();
  const browser = await puppeteer.launch({ args: ['--no-sandbox'], headless: 'new' });
  const page = await browser.newPage();

  for (const route of routes) {
    const url = BASE_URL + route;
    const entry = { route, url, blocks: [], errors: [], warnings: [] };
    try {
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
      // Wait for Helmet/useEffect to finish injecting
      await new Promise(r => setTimeout(r, 800));
      const blocks = await page.$$eval('script[type="application/ld+json"]', els => els.map(e => e.textContent || ''));
      validateBlocks(blocks, entry);
    } catch (e) {
      entry.errors.push({ kind: 'load', message: e.message });
    }
    report.push(entry);
    const flag = entry.errors.length ? 'ERR' : entry.warnings.length ? 'WARN' : 'OK';
    console.log(`[${flag}] ${route} — ${entry.blocks.length} blocks, ${entry.errors.length} errors, ${entry.warnings.length} warnings`);
  }

  await browser.close();
}

// Write reports
fs.mkdirSync(REPORT_DIR, { recursive: true });
writeFileAtomicSync(join(REPORT_DIR, 'jsonld-report.json'), JSON.stringify(report, null, 2));

let md = `# JSON-LD Validation Report\n\nMode: ${modeLabel}\nRoutes scanned: ${report.length}\n\n`;
const errs = report.filter(r => r.errors.length);
const warns = report.filter(r => r.warnings.length);
md += `- Routes with parse errors: **${errs.length}**\n- Routes with missing-field warnings: **${warns.length}**\n\n`;

if (errs.length) {
  md += `## Parse / load errors\n\n`;
  for (const r of errs) {
    md += `### ${r.route}\n`;
    for (const e of r.errors) md += `- (${e.kind}) ${e.message}\n`;
    md += '\n';
  }
}
if (warns.length) {
  md += `## Missing required fields\n\n`;
  for (const r of warns) {
    md += `### ${r.route}\n`;
    for (const w of r.warnings) md += `- **${w.type}** missing: ${w.missing.join(', ')}\n`;
    md += '\n';
  }
}
if (!errs.length && !warns.length) md += `All schemas pass parse + required-field checks.\n`;

const markdownReport = join(REPORT_DIR, 'jsonld-report.md');
writeFileAtomicSync(markdownReport, md);
console.log(`\nReport: ${markdownReport} (${errs.length} err routes, ${warns.length} warn routes)`);
process.exit(errs.length ? 1 : 0);
