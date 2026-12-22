// Export existing FAQ/glossary copy into the first response. No generated
// medical answers, dates or review claims are introduced here.
import { writeFileSync } from 'node:fs';
import { faqArticles } from '../src/data/faqArticles';
import { GLOSSARY_CONTENT } from '../src/data/glossary-content';
import { dailyTips, dailyLivingIntro } from '../src/data/dailyTips';
import { fitSeoDescription, fitSeoTitle } from '../src/lib/technicalSeo.mjs';
const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const entries: Record<string, unknown> = {};
const paragraphs = (text: string) => text.split(/\n\n+/)
  .map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
for (const tip of dailyTips) {
  entries[`/daily-tips/${tip.slug}`] = {
    title: fitSeoTitle(`${tip.metaTitle || tip.title} — Daily Living Tips`, { brand: false }),
    description: fitSeoDescription(tip.desc), question: tip.title, bodyHtml: paragraphs(tip.detail),
    breadcrumb: tip.title,
    relatedLinks: [{ path: '/daily-tips/overview', title: dailyLivingIntro.title }],
  };
}
const tipHubs: Array<[string, string, string, string]> = [
  ['daily-living', dailyLivingIntro.title, dailyLivingIntro.subtitle, dailyLivingIntro.content],
  ['health-tips', 'Everyday arthritis tips for joint health', 'Short, practical everyday tips for living with arthritis in the UK — movement, food, pacing and sleep.', dailyLivingIntro.tipsOverview],
  ['overview', 'Daily Living Tips', 'Browse practical daily-living tips for arthritis: pacing, sleep, food and home tasks.', 'Browse the published daily-living tips from Living With Arthritis.'],
];
for (const [slug, title, description, content] of tipHubs) {
  entries[`/daily-tips/${slug}`] = {
    title: fitSeoTitle(slug === "overview" ? `${title} | Living With Arthritis` : `${title} — Daily Living Tips`, { brand: false }), description: fitSeoDescription(description),
    question: title, bodyHtml: paragraphs(content), breadcrumb: title,
    relatedLinks: dailyTips.map((tip) => ({ path: `/daily-tips/${tip.slug}`, title: tip.title })),
  };
}
for (const article of faqArticles) {
  entries[`/faq/${article.slug}`] = {
    title: fitSeoTitle(article.seoTitle || `${article.question} | Living With Arthritis`, { brand: false }),
    description: fitSeoDescription(article.metaDescription || article.quickAnswer),
    question: article.h1 ?? article.question, answer: article.quickAnswer, breadcrumb: article.title,
    bodyHtml: article.sections.map((s) => `<h2>${esc(s.heading)}</h2><p>${esc(s.content)}</p>`).join(''),
    faqs: [{ q: article.question, a: article.quickAnswer }],
    sources: (article.citations || []).map((c) => ({ name: c.label, url: c.url })),
    relatedLinks: [{ path: '/faq', title: 'More arthritis questions and answers' }, { path: '/blog/archive', title: 'Browse all arthritis guides' }],
  };
}
for (const [slug, term] of Object.entries(GLOSSARY_CONTENT)) {
  entries[`/glossary/${slug}`] = {
    title: (() => { const t = fitSeoTitle(`${term.label}: meaning and arthritis care | Living With Arthritis`, { brand: false }); return t.length < 30 ? fitSeoTitle(`${term.label} | Living With Arthritis`, { brand: false }) : t; })(),
    // Short definitions alone shipped 64-78 char metas (8 glossary pages
    // under 80 on 20 Dec 2026); add a plain-English framing sentence.
    description: fitSeoDescription(term.short.length >= 120 ? term.short : `${term.short} Plain-English glossary from Living With Arthritis.`), question: term.label, answer: term.short,
    breadcrumb: term.label, bodyHtml: `<p>${esc(term.body)}</p>` + (term.context ? `<h2>Where you may see this term</h2><p>${esc(term.context)}</p>` : ''),
    definedTerm: { name: term.label, description: term.body },
    ...(term.editorialUpdatedAt ? { updatedAt: term.editorialUpdatedAt } : {}),
    ...(term.reviewNote ? { summaryReviewNote: term.reviewNote } : {}),
    ...(term.sources ? { sources: term.sources } : {}),
    relatedLinks: [{ path: '/glossary', title: 'Arthritis glossary' }, ...(term.guideLinks || []).map((l) => ({ path: l.path, title: l.label })), ...(term.related || [])
      .filter((s) => GLOSSARY_CONTENT[s]).map((s) => ({ path: `/glossary/${s}`, title: GLOSSARY_CONTENT[s].label }))],
  };
}
writeFileSync('scripts/editorial-head-data.json', JSON.stringify(entries, null, 2) + '\n');
console.log(`[editorial-head-data] exported ${Object.keys(entries).length} existing FAQ and glossary pages`);
