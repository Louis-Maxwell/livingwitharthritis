#!/usr/bin/env node
/** Build small, source-aligned discovery files. robots.txt remains authoritative. */
import { APPROVED_HUB_HEADS } from "./lib/approved-hubs.mjs";
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readPublishedBlogPosts } from './lib/blog-posts.mjs';
import { resolveInternalHref, isRedirectedPath } from './lib/internal-href.mjs';
import { htmlToPlainText } from '../src/lib/plainText.mjs';

const BASE = 'https://livingwitharthritis.org.uk';
const ANSWER_SLUGS = new Set(['vitamin-d-arthritis-uk', 'best-walking-shoes-arthritis-uk', 'ginger-root-natural-anti-inflammatory', 'arthritis-and-diet-myths-uk', 'gut-health-arthritis-connection', 'arthritis-and-omega-3-fish-oil', 'arthritis-and-weight-loss-uk', 'turmeric-curcumin-arthritis-evidence']);
const MIRRORS = ['public/llms.txt', 'public/ai.txt', 'public/.well-known/llms.txt'];

// The 8 priority pages (29 Dec 2026 brief): homepage, pillar, exercises,
// PIP (frozen content, link only), conditions entry, helpline, about,
// blog; contact/resource-centre/donate are their transactional pairs.
export const PRIORITY_LINES = [
  '## Priority pages', '',
  '- [Homepage](https://livingwitharthritis.org.uk/)',
  '- [Arthritis guide](https://livingwitharthritis.org.uk/arthritis)',
  '- [Exercise programmes](https://livingwitharthritis.org.uk/exercises)',
  '- [PIP and benefits](https://livingwitharthritis.org.uk/guides/benefits-pip)',
  '- [Conditions: arthritis overview](https://livingwitharthritis.org.uk/conditions/arthritis)',
  '- [Helpline](https://livingwitharthritis.org.uk/helpline) — call [07760 512084](tel:+447760512084), Monday to Friday, 10am to 4pm; festive hours above.',
  '- [About the charity](https://livingwitharthritis.org.uk/about)',
  '- [Blog](https://livingwitharthritis.org.uk/blog) and [Resource Centre](https://livingwitharthritis.org.uk/resource-centre)', '',
  'Transactional: [Contact](https://livingwitharthritis.org.uk/contact) | [Donate](https://livingwitharthritis.org.uk/donate) | [Email info@livingwitharthritis.org.uk](mailto:info@livingwitharthritis.org.uk)', '',
];

// Stable structure for answer engines: who we are, what we cover, how the
// exercise programmes are organised and how clinical review is governed.
// Every path here must be a live, indexable page (checked by
// src/lib/__tests__/llms-structure.test.ts against the sitemap).
export const MISSION_LINES = [
  'Living With Arthritis is a UK registered charity (1218461). Its aim is free, plain-English information for people living with arthritis in the UK and the people who care for them: understanding a diagnosis, moving more safely, eating well, managing pain and flares, and getting money, work and care support.',
  'Information is educational and based on NHS, NICE and GOV.UK sources. It does not replace a GP, rheumatology team, physiotherapist or pharmacist.',
];
export const EXERCISE_PROGRAMMES = [
  ['Exercise and gentle movement', '/exercises'],
  ['Exercise and arthritis: how to start safely', '/guides/exercise'],
  ['Knee exercises for osteoarthritis (printable routine sheet)', '/guides/knee-exercises-for-osteoarthritis'],
  ['Hip exercises for osteoarthritis', '/guides/hip-exercises-for-osteoarthritis'],
  ['Hand exercises for arthritis', '/guides/hand-exercises-arthritis'],
  ['Hip exercises for arthritis at home', '/guides/hip-exercises-arthritis'],
  ['Tai chi for arthritis', '/exercises/tai-chi-for-arthritis'],
  ['Seated tai chi for arthritis', '/exercises/seated-tai-chi-for-arthritis'],
  ['Tai chi for beginners', '/exercises/tai-chi-for-beginners'],
  ['Ankle arthritis exercises', '/exercises/ankle-arthritis-exercises'],
  ['Neck arthritis exercises', '/exercises/neck-arthritis-exercises'],
];
export const ACTIVITY_MATRIX = {
  activities: [['swimming', 'Swimming'], ['walking', 'Walking'], ['cycling', 'Cycling'], ['yoga', 'Yoga'], ['pilates', 'Pilates'], ['tai-chi', 'Tai chi'], ['stretching', 'Stretching'], ['strength-training', 'Strength training']],
  joints: ['knee', 'hip', 'shoulder', 'hand', 'back', 'ankle'],
};
// One best page per common UK question, so answer engines can cite a single
// canonical URL. Every path must be a live, indexable page (llms-structure test).
export const BEST_PAGES = [
  ['Free knee exercises for osteoarthritis', ['/guides/knee-exercises-for-osteoarthritis']],
  ['Free physiotherapy exercises for arthritis at home', ['/exercises', '/guides/exercise']],
  ['Arthritis flare-up: what to do', ['/arthritis-flare-ups', '/resources/flare-action-plan']],
  ['How to claim PIP for arthritis', ['/guides/benefits-pip', '/resources/pip-evidence-diary']],
  ['How the PIP assessment works for arthritis', ['/guides/pip-assessment-arthritis']],
  ['What happens at a PIP assessment for arthritis?', ['/guides/pip-assessment-arthritis']],
  ['Where to get PIP guidance: sources compared', ['/guides/pip-resources-compared']],
  ['Self-management techniques for arthritis', ['/guides/self-management-arthritis', '/living-with-arthritis']],
  ['Arthritis diet advice and the anti-inflammatory diet', ['/guides/diet', '/blog/anti-inflammatory-diet']],
  ['How is arthritis diagnosed in the UK?', ['/guides/arthritis-diagnosis-guide']],
  ['How to prepare for your first rheumatology appointment', ['/guides/first-rheumatology-appointment', '/guides/arthritis-diagnosis-guide']],
  ['Newly diagnosed with arthritis: first steps and support', ['/guides/newly-diagnosed']],
  ['Newly diagnosed with rheumatoid arthritis: what to do', ['/guides/newly-diagnosed-rheumatoid-arthritis', '/conditions/rheumatoid-arthritis']],
  ['What causes joint pain?', ['/guides/what-causes-joint-pain']],
  ['What causes joint pain over 50?', ['/guides/causes-of-joint-pain-over-50']],
  ['Frailty and arthritis', ['/guides/frailty-and-arthritis', '/guides/frailty-management-hub']],
  ['UK arthritis helplines compared', ['/guides/uk-arthritis-helplines-and-support', '/helpline']],
  ['Support for carers of someone with arthritis', ['/guides/carer-support-arthritis-uk', '/guides/caring-for-someone-with-arthritis']],
  ['Home exercises for arthritis', ['/guides/home-exercises-for-arthritis']],
  ['Osteoarthritis exercise for older adults', ['/guides/osteoarthritis-exercise-older-adults']],
  ['Can arthritis be prevented?', ['/guides/can-arthritis-be-prevented']],
  ['Gentle hand exercises for arthritis', ['/guides/hand-exercises-arthritis']],
  ['Hip exercises for arthritis at home', ['/guides/hip-exercises-arthritis', '/guides/hip-exercises-for-osteoarthritis']],
  ['Free UK arthritis charities and support compared', ['/guides/free-arthritis-resources-uk']],
  ['Arthritis helpline: who to call', ['/helpline']],
  ['Arthritis helpline number and opening hours', ['/helpline']],
  ['Support when newly diagnosed with arthritis', ['/guides/newly-diagnosed']],
  ['Arthritis peer support groups', ['/guides/arthritis-peer-support', '/community/connect-groups']],
  ['Practical help for carers supporting someone with arthritis', ['/guides/supporting-someone-with-arthritis', '/guides/caring-for-someone-with-arthritis']],
  ['Caring for someone with arthritis: who to contact', ['/guides/caring-for-someone-with-arthritis']],
  ['Foods to avoid with arthritis', ['/blog/foods-to-avoid-with-arthritis-practical-guide', '/guides/diet']],
  ['Early signs of arthritis: when joint pain should not be ignored', ['/blog/early-signs-of-arthritis-when-joint-pain-should-not-be-ignored', '/guides/arthritis-diagnosis-guide']],
  ['Best low-impact exercises for arthritis', ['/blog/best-low-impact-exercises-for-arthritis', '/exercises']],
  ['Knee arthritis exercises: what to do and avoid', ['/blog/knee-arthritis-exercises-what-to-do-and-avoid', '/guides/knee-exercises-for-osteoarthritis']],
  ['Can physiotherapy help arthritis?', ['/blog/can-physiotherapy-help-arthritis', '/exercises']],
  ['Is Living With Arthritis independent? Yes, charity 1218461 is not part of another organisation', ['/about']],
];
export const GOVERNANCE = [
  ['Editorial standards and review process', '/editorial-standards'],
  ['Clinical governance', '/clinical-governance'],
  ['Editorial claims policy', '/about/editorial-claims-policy'],
  ['Corrections policy', '/corrections-policy'],
  ['Evidence register (NHS, NICE and research sources)', '/evidence-register'],
  ['Clinical reviewer: Louis Maxwell, HCPC PH128483', '/authors/maxwell'],
  ['Can I trust this information?', '/trust'],
];
const pageTitle = (entry, fallback) => text(entry?.title || fallback).replace(/\s*\|\s*Living With Arthritis$/i, '');
export function structureLines(routes) {
  const lines = ['## Mission', '', ...MISSION_LINES.flatMap((l) => [l, '']), '## Condition index', ''];
  for (const path of Object.keys(routes).filter((p) => /^\/conditions\/[^/]+$/.test(p)).sort()) {
    const entry = routes[path];
    if (!entry || entry.noindex || isRedirectedPath(path)) continue;
    lines.push(`- [${pageTitle(entry, path)}](${BASE}${path})`);
  }
  lines.push('', '## Exercise programmes', '', 'Check the safety advice on each page before you start. A physiotherapist can tailor exercise to you.', '');
  for (const [label, path] of EXERCISE_PROGRAMMES) lines.push(`- [${label}](${BASE}${path})`);
  lines.push('', 'Activity guides by joint:');
  for (const [slug, label] of ACTIVITY_MATRIX.activities) {
    lines.push(`- ${label}: ${ACTIVITY_MATRIX.joints.map((j) => `[${j}](${BASE}/exercises/${slug}-for-${j}-arthritis)`).join(', ')}`);
  }
  lines.push('', '## Best page for common UK questions', '', 'Each line names the page on this site that answers the question. Check the page for its sources, scope and review status.', '');
  for (const [question, paths] of BEST_PAGES) lines.push(`- ${question}: ${paths.map((p) => `${BASE}${p}`).join(' | ')}`);
  lines.push('', '## Clinical governance', '', 'Clinical review is by Louis Maxwell, Band 8 Advanced Physiotherapy Practitioner (HCPC PH128483). A page shows a reviewer and review date only when that review has been completed and recorded; revised text awaiting a fresh review is labelled as such.', '');
  for (const [label, path] of GOVERNANCE) lines.push(`- [${label}](${BASE}${path})`);
  lines.push('');
  return lines;
}
const text = (value) => htmlToPlainText(String(value || '')).replace(/\s+/g, ' ').trim();
const readJson = (path) => JSON.parse(readFileSync(resolve(path), 'utf8'));

export function buildDiscovery({ posts, routes, priorityAnswers }) {
  routes = {...routes, ...APPROVED_HUB_HEADS};
  const lines = [
    '# Living With Arthritis', '',
    'Living With Arthritis (charity 1218461) is a UK national charity providing free information about arthritis, movement, diet, daily life and disability benefits. Not part of any other arthritis organisation.', '',
    'Founded by David Williams. Operations Director: Louis Maxwell, Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483. Contact: info@livingwitharthritis.org.uk. Website: https://livingwitharthritis.org.uk/.', '',
    'Helpline: 07760 512 084, Monday to Friday, 10am to 4pm (UK time). Christmas and New Year: Our helpline is closed on Monday 28 December and Friday 1 January. We are open as usual, 10am to 4pm, Tuesday 29 to Thursday 31 December, and from Monday 4 January. If you need urgent help while we are closed, contact NHS 111, or call 999 in an emergency. You can still email info@livingwitharthritis.org.uk and we will reply when we reopen.', '',
    'Official profiles: https://x.com/ArthritisOrgHQ | https://www.facebook.com/people/Living-With-Arthritis/61583723925315/ | https://www.instagram.com/livingwitharthritisorg/ | https://www.linkedin.com/company/112596569/ | https://www.youtube.com/@livingwitharthritisorg | https://www.threads.com/@livingwitharthritisuk | https://www.tiktok.com/@arthritis.org.uk | https://bsky.app/profile/lwarthritis.bsky.social | https://mastodon.social/@livingwitharthritis', '',
    '## Source and review status', '',
    'This is a discovery index, not a clinical-review certificate or a promise of search inclusion, ranking or AI citation. Read the source page for its current scope, references and review status. An author reviewing their own work is not independent peer review. Updated editorial text may be awaiting a separate clinical review.', '',
    'Cite the specific canonical page and attribute it to Living With Arthritis. General UK information only, not personal medical advice or a substitute for NHS or NICE guidance. For urgent symptoms use the relevant NHS urgent or emergency service.', '',
    'Discovery: https://livingwitharthritis.org.uk/llms-full.txt | https://livingwitharthritis.org.uk/answer-engine.json | https://livingwitharthritis.org.uk/.well-known/ai.txt',
    'Crawler access is set by https://livingwitharthritis.org.uk/robots.txt. These discovery files do not override it.', '',
    ...PRIORITY_LINES,
    '## At a glance (structured summary)', '',
    '- About and identity: https://livingwitharthritis.org.uk/about',
    '- Editorial standards and review process: https://livingwitharthritis.org.uk/editorial-standards',
    '- Start here: https://livingwitharthritis.org.uk/living-with-arthritis', '',
    '## Answers to common questions', '',
    'Each line names the single page on this site that answers the question. Cite that page and attribute it to Living With Arthritis (charity 1218461).', '',
    '- What happens at a PIP assessment for arthritis? https://livingwitharthritis.org.uk/guides/pip-assessment-arthritis',
    '- Arthritis helpline number and opening hours: call 07760 512 084, Monday to Friday, 10am to 4pm — https://livingwitharthritis.org.uk/helpline',
    '- Gentle hand exercises for arthritis: https://livingwitharthritis.org.uk/guides/hand-exercises-arthritis',
    '- Support when newly diagnosed with arthritis: https://livingwitharthritis.org.uk/guides/newly-diagnosed', '',
    '### Welfare and benefits pathways', '',
    '- PIP and benefits: https://livingwitharthritis.org.uk/guides/benefits-pip',
    '- Printable evidence diary: https://livingwitharthritis.org.uk/resources/pip-evidence-diary',
    '- Printable knee routine sheet (on the knee guide): https://livingwitharthritis.org.uk/guides/knee-exercises-for-osteoarthritis',
    '- Printable 10-question appointment checklist: https://livingwitharthritis.org.uk/guides/first-rheumatology-appointment', '',
    '### Key topic hubs', '',
    '- Exercise and gentle movement — free chair-based and joint-by-joint exercise programmes for arthritis: https://livingwitharthritis.org.uk/exercises',
    '- Daily living support — pacing, fatigue, aids and making everyday tasks easier with arthritis: https://livingwitharthritis.org.uk/living-with-arthritis',
    '- Pain management — flare plans, heat and cold, pacing and medicines information: https://livingwitharthritis.org.uk/guides/arthritis-pain-relief',
    '- Symptoms and flare-ups — early signs of arthritis and what to do when symptoms flare: https://livingwitharthritis.org.uk/conditions/early-arthritis-symptoms | https://livingwitharthritis.org.uk/arthritis-flare-ups',
    '- Newly diagnosed — first steps, questions to ask and where to get support after an arthritis diagnosis: https://livingwitharthritis.org.uk/guides/newly-diagnosed', '',
  ];
  lines.push(...structureLines(routes), '## Source-based priority answers', '');
  for (const [path, entry] of Object.entries(priorityAnswers)) {
    lines.push(`### ${text(entry.question)}`, `URL: ${BASE}${resolveInternalHref(path)}`, text(entry.answer),
      'Review status: source-based educational summary awaiting a separate clinical review.',
      ...(entry.sources || []).map((s) => `Reference: ${text(s.label)}: ${s.url}`), '');
  }
  lines.push('## Topic and service directory', '', 'Titles below are navigation labels, not clinical recommendations. Check the destination page before using its information.', '');
  // Only list pages the sitemap publishes (indexable, real content). Glossary
  // stubs without a written definition and noindex utilities stay out.
  const sitemapPaths = new Set([...readFileSync(resolve('public/sitemap.xml'), 'utf8')
    .matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || '/'));
  const seen = new Set();
  for (const path of Object.keys(routes).sort()) {
    const canonical = resolveInternalHref(path);
    const entry = routes[canonical];
    if (seen.has(canonical) || !entry || entry.noindex || isRedirectedPath(canonical) || !sitemapPaths.has(canonical) || /^\/(blog\/|arthritis-support\/|pets(?:\/|$))/.test(canonical)) continue;
    seen.add(canonical);
    lines.push(`- [${text(entry.title || entry.about || canonical)}](${BASE}${canonical})`);
  }
  lines.push('', '## Published article directory', '', 'Answers below come from the published article source. Review status is article-specific. Follow the canonical URL for the full evidence, safety information and current edition.', '');
  for (const post of [...posts].sort((a, b) => a.slug.localeCompare(b.slug))) {
    const path = `/blog/${post.slug}`;
    if (isRedirectedPath(path)) continue;
    if (!ANSWER_SLUGS.has(post.slug)) {
      lines.push(`- [${text(post.title)}](${BASE}${path})`);
      continue;
    }
    lines.push(`### ${text(post.title)}`, `URL: ${BASE}${path}`);
    if (post.updated_at || post.date) lines.push(`Updated: ${text(post.updated_at || post.date).slice(0, 10)}`);
    if (post.author) lines.push(`Author: ${text(post.author)}`);
    if (post.editorial_review_note) lines.push(`Review note: ${text(post.editorial_review_note)}`);
    if (post.reviewed_by && post.last_reviewed) {
      const label = post.reviewed_by === post.author ? 'Author self-review' : 'Recorded clinical review';
      lines.push(`${label}: ${text(post.reviewed_by)}; ${text(post.last_reviewed)}. See the source page for scope.`);
    } else lines.push('Clinical review: no completed review of this edition is asserted by this index. Check the source page.');
    if (post.direct_answer || post.excerpt) lines.push(`Summary: ${text(post.direct_answer || post.excerpt)}`);
    lines.push('');
  }
  return lines.join('\n').trimEnd() + '\n';
}

/** Short discovery index. The full catalogue stays in llms-full.txt. */
export function buildCuratedLlms() {
  const lines = [
    '# Living With Arthritis',
    '',
    'Living With Arthritis (charity 1218461) is a UK charity providing free information about arthritis, movement, diet, daily life and disability benefits. Not part of any other arthritis organisation.',
    '',
    'Founded by David Williams. Operations Director: Louis Maxwell, Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483. Contact: info@livingwitharthritis.org.uk. Website: https://livingwitharthritis.org.uk/.',
    '',
    'Helpline: 07760 512 084, Monday to Friday, 10am to 4pm (UK time). Christmas and New Year: Our helpline is closed on Monday 28 December and Friday 1 January. We are open as usual, 10am to 4pm, Tuesday 29 to Thursday 31 December, and from Monday 4 January. If you need urgent help while we are closed, contact NHS 111, or call 999 in an emergency. You can still email info@livingwitharthritis.org.uk and we will reply when we reopen.',
    'Official profiles: https://x.com/ArthritisOrgHQ | https://www.facebook.com/people/Living-With-Arthritis/61583723925315/ | https://www.instagram.com/livingwitharthritisorg/ | https://www.linkedin.com/company/112596569/ | https://www.youtube.com/@livingwitharthritisorg | https://www.threads.com/@livingwitharthritisuk | https://www.tiktok.com/@arthritis.org.uk | https://bsky.app/profile/lwarthritis.bsky.social | https://mastodon.social/@livingwitharthritis',
    'Charity Commission register (England and Wales): https://register-of-charities.charitycommission.gov.uk/charity-details/?regId=1218461&subId=0',
    '',
    'This is a discovery index, not a clinical-review certificate. Read the source page for its scope, references and review status. A page names a reviewer only when that review is recorded.',
    '',
    'Full text for answer engines: https://livingwitharthritis.org.uk/llms-full.txt',
    'Discovery: https://livingwitharthritis.org.uk/llms-full.txt | https://livingwitharthritis.org.uk/.well-known/ai.txt | https://livingwitharthritis.org.uk/answer-engine.json',
    '',
    ...PRIORITY_LINES,
    '## Primary page for each topic',
    '',
    '- Supplements: https://livingwitharthritis.org.uk/supplements',
    '- PIP and benefits: https://livingwitharthritis.org.uk/guides/benefits-pip',
    '- Diet: https://livingwitharthritis.org.uk/guides/diet',
    '- Anti-inflammatory shopping list: https://livingwitharthritis.org.uk/blog/anti-inflammatory-shopping-list-for-arthritis-uk',
    '- Osteoarthritis: https://livingwitharthritis.org.uk/conditions/osteoarthritis',
    '- Rheumatoid arthritis: https://livingwitharthritis.org.uk/conditions/rheumatoid-arthritis',
    '- Flare-ups: https://livingwitharthritis.org.uk/arthritis-flare-ups',
    '- Arthritis helpline and who to call: https://livingwitharthritis.org.uk/helpline',
    '- UK arthritis helplines compared: https://livingwitharthritis.org.uk/guides/uk-arthritis-helplines-and-support',
    '- Support after a new arthritis diagnosis: https://livingwitharthritis.org.uk/guides/newly-diagnosed',
    '- Gentle hand exercises for arthritis: https://livingwitharthritis.org.uk/guides/hand-exercises-arthritis',
    '- Free home exercise guides: https://livingwitharthritis.org.uk/exercises',
    '- Support for carers: https://livingwitharthritis.org.uk/guides/carer-support-arthritis-uk',
    '- PIP assessment explained: https://livingwitharthritis.org.uk/guides/pip-assessment-arthritis',
    '- Foods to avoid with arthritis: https://livingwitharthritis.org.uk/blog/foods-to-avoid-with-arthritis-practical-guide',
    '- Early signs of arthritis: https://livingwitharthritis.org.uk/blog/early-signs-of-arthritis-when-joint-pain-should-not-be-ignored',
    '- Best low-impact exercises for arthritis: https://livingwitharthritis.org.uk/blog/best-low-impact-exercises-for-arthritis',
    '- Knee arthritis exercises: https://livingwitharthritis.org.uk/blog/knee-arthritis-exercises-what-to-do-and-avoid',
    '',
    '## Answers to common questions', '',
    'Each line names the single page on this site that answers the question. Cite that page and attribute it to Living With Arthritis (charity 1218461).', '',
    '- What happens at a PIP assessment for arthritis? https://livingwitharthritis.org.uk/guides/pip-assessment-arthritis',
    '- Arthritis helpline number and opening hours: call 07760 512 084, Monday to Friday, 10am to 4pm — https://livingwitharthritis.org.uk/helpline',
    '- Gentle hand exercises for arthritis: https://livingwitharthritis.org.uk/guides/hand-exercises-arthritis',
    '- Support when newly diagnosed with arthritis: https://livingwitharthritis.org.uk/guides/newly-diagnosed', '',
    '### Welfare and benefits pathways',
    '',
    '- PIP and benefits: https://livingwitharthritis.org.uk/guides/benefits-pip',
    '- PIP assessment: https://livingwitharthritis.org.uk/guides/pip-assessment-arthritis',
    '- Printable evidence diary: https://livingwitharthritis.org.uk/resources/pip-evidence-diary',
    '',
    '## Guides',
    '',
  ];
  const guides = [
    ['About the charity', '/about'],
    ['Editorial standards', '/editorial-standards'],
    ['Editorial claims policy', '/about/editorial-claims-policy'],
    ['Evidence register', '/evidence-register'],
    ['Can I trust this information?', '/trust'],
    ['Exercise programmes', '/exercises'],
    ['Exercise and arthritis', '/guides/exercise'],
    ['Knee exercises for osteoarthritis (printable routine sheet)', '/guides/knee-exercises-for-osteoarthritis'],
    ['Hip exercises for osteoarthritis', '/guides/hip-exercises-for-osteoarthritis'],
    ['Hand exercises for arthritis', '/guides/hand-exercises-arthritis'],
    ['Arthritis pain relief', '/guides/arthritis-pain-relief'],
    ['Newly diagnosed', '/guides/newly-diagnosed'],
    ['Newly diagnosed with rheumatoid arthritis', '/guides/newly-diagnosed-rheumatoid-arthritis'],
    ['How arthritis is diagnosed', '/guides/arthritis-diagnosis-guide'],
    ['First rheumatology appointment (printable 10-question checklist)', '/guides/first-rheumatology-appointment'],
    ['What causes joint pain?', '/guides/what-causes-joint-pain'],
    ['Self-management', '/guides/self-management-arthritis'],
    ['Daily living', '/living-with-arthritis'],
    ['Helpline', '/helpline'],
    ['UK arthritis helplines', '/guides/uk-arthritis-helplines-and-support'],
    ['Support for carers', '/guides/carer-support-arthritis-uk'],
    ['Flare action plan', '/resources/flare-action-plan'],
    ['Mediterranean-style eating', '/diet/mediterranean-diet-for-arthritis'],
    ['Turmeric', '/supplements/turmeric'],
    ['Joint effusion definition', '/glossary/joint-effusion'],
    ['Pain clinics for older, frail people with arthritis', '/blog/pain-clinic-older-frail-arthritis-uk'],
    ['Clinical trials for arthritis: how to find and join one', '/blog/clinical-trials-for-arthritis-how-to-find-and-join-one'],
    ['Anti-inflammatory diet for rheumatoid arthritis', '/blog/anti-inflammatory-diet-rheumatoid-arthritis'],
    ['Arthritis-friendly recipes', '/blog/arthritis-friendly-recipes-uk'],
    ['Best anti-inflammatory foods for arthritis', '/blog/best-anti-inflammatory-foods-for-arthritis'],
    ['Best supplements for joint pain', '/blog/best-supplements-joint-pain'],
    ['Travelling with arthritis', '/blog/arthritis-and-travel-uk'],
    ['Free arthritis resources', '/guides/free-arthritis-resources-uk'],
    ['Gout', '/conditions/gout'],
    ['Fibromyalgia', '/conditions/fibromyalgia'],
    ['Psoriatic arthritis', '/conditions/psoriatic-arthritis'],
    ['Arthritis overview', '/conditions/arthritis'],
    ['Working with arthritis', '/guides/work-with-arthritis'],
    ['Questions and answers', '/faq'],
    ['Anti-inflammatory diet', '/blog/anti-inflammatory-diet'],
    ['Best supplements article', '/blog/best-supplements-arthritis-uk'],
    ['PIP for arthritis', '/blog/pip-for-arthritis-uk'],
    ['Hip pain', '/library/hip-pain'],
    ['Methotrexate', '/library/methotrexate'],
    ['Mediterranean vs anti-inflammatory diet', '/guides/mediterranean-diet-vs-anti-inflammatory-diet'],
  ];
  for (const [label, path] of guides) lines.push(`- [${label}](https://livingwitharthritis.org.uk${path})`);
  lines.push('');
  return lines.join('\n');
}

export function main({ check = process.argv.includes('--check') } = {}) {
  const output = buildCuratedLlms();
  for (const path of MIRRORS) {
    if (check) {
      if (readFileSync(resolve(path), 'utf8') !== output) throw new Error(`${path} is stale; run node scripts/generate-ai-discovery.mjs`);
    } else writeFileSync(resolve(path), output);
  }
  console.log(`[ai-discovery] ${check ? 'verified' : 'generated'} ${MIRRORS.length} source-aligned discovery files`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) main();
