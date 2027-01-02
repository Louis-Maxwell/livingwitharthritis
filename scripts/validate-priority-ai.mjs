#!/usr/bin/env node
/**
 * Priority-page AI visibility guard (staged 29 Dec 2026).
 * Read-only text checks: the 8 priority pages are discoverable in every
 * AI surface, entity facts are exact, helpline + festive hours are
 * present, brand never carries a UK suffix, and PIP is linked (its
 * content is frozen and never edited by this programme).
 * Usage: node scripts/validate-priority-ai.mjs [repoRoot]
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.argv[2] || '.';
const read = (p) => { try { return readFileSync(resolve(root, p), 'utf8'); } catch { return ''; } };
const BASE = 'https://livingwitharthritis.org.uk';
export const PRIORITY = ['/', '/arthritis', '/exercises', '/guides/benefits-pip',
  '/conditions/arthritis', '/helpline', '/about', '/blog'];
const PAIRS = ['/contact', '/resource-centre', '/donate'];
const failures = [];
const need = (file, text, needles) => {
  if (!text) { failures.push(`${file}: missing`); return; }
  for (const n of needles) if (!text.includes(n)) failures.push(`${file}: missing "${n}"`);
  if (/Living With Arthritis UK\b/.test(text)) failures.push(`${file}: brand+UK suffix`);
};

const entity = ['1218461', 'David Williams', 'Louis Maxwell', 'Operations Director',
  'Band 8 Advanced Physiotherapy Practitioner', 'PH128483',
  '07760 512', 'Monday to Friday, 10am to 4pm',
  'closed on Monday 28 December and Friday 1 January',
  'Tuesday 29 to Thursday 31 December', 'from Monday 4 January'];
const priorityUrls = [...PRIORITY, ...PAIRS].map((p) => BASE + (p === '/' ? '/' : p));

for (const f of ['public/llms.txt', 'public/ai.txt', 'public/.well-known/llms.txt']) {
  need(f, read(f), [...entity, ...priorityUrls.map((u) => `](${u})`), 'tel:+447760512084']);
}
need('public/.well-known/ai.txt', read('public/.well-known/ai.txt'),
  [...entity, ...PRIORITY.map((p) => `Preferred-Cite: ${BASE}${p === '/' ? '/' : p}`)]);
need('public/robots.txt', read('public/robots.txt'),
  ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended',
   'Sitemap: https://livingwitharthritis.org.uk/sitemap-index.xml']);

const aeText = read('public/answer-engine.json');
need('public/answer-engine.json', aeText, [...entity.filter((e) => !e.includes('07760')),
  '+44 7760 512084', '"priorityPages"']);
try {
  const ae = JSON.parse(aeText);
  const urls = (ae.priorityPages || []).map((p) => p.url || p);
  for (const p of PRIORITY) if (!urls.includes(BASE + (p === '/' ? '/' : p)))
    failures.push(`answer-engine.json: priorityPages missing ${p}`);
  if (!JSON.stringify(ae.mainEntity?.clinician || {}).includes('Operations Director'))
    failures.push('answer-engine.json: clinician missing Operations Director');
} catch { failures.push('public/answer-engine.json: invalid JSON'); }

need('src/config/contact.ts', read('src/config/contact.ts'),
  ['07760 512 084', 'Monday to Friday, 10am to 4pm', 'HELPLINE_FESTIVE_NOTICE']);
need('src/components/HelplineWidget.tsx', read('src/components/HelplineWidget.tsx'),
  ['HELPLINE_HOURS_SHORT', 'HELPLINE_FESTIVE_NOTICE', '/helpline', 'tel:']);
need('src/pages/ApprovedArthritisHub.tsx', read('src/pages/ApprovedArthritisHub.tsx'),
  ['/helpline', '/contact', '/donate', '/guides/benefits-pip']);

const hubs = JSON.parse(read('src/data/approvedHubPages.json') || '{}');
const arth = hubs['/arthritis'] || {};
const qaWords = (arth.quickAnswer?.answer || '').trim().split(/\s+/).filter(Boolean).length;
if (qaWords < 40 || qaWords > 55) failures.push(`/arthritis Quick Answer ${qaWords} words (want 40-55)`);
const title = arth.seoTitle || `${arth.title} | Living With Arthritis`;
if (title.length > 65) failures.push(`/arthritis title ${title.length} chars (want <=65)`);
if ((arth.description || '').length > 155) failures.push(`/arthritis description ${(arth.description || '').length} chars (want <=155)`);

const heads = JSON.parse(read('scripts/ai-head-data.json') || '{}');
for (const p of ['/contact', '/resource-centre'])
  if (!heads[p]?.answer) failures.push(`ai-head-data.json: missing ${p} answer`);

if (failures.length) {
  console.error('[priority-ai] FAIL'); failures.forEach((f) => console.error('- ' + f));
  process.exitCode = 1;
} else console.log('[priority-ai] PASS — 8 priority pages discoverable, entity/helpline/festive exact');
