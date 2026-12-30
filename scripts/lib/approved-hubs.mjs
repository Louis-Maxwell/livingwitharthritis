import { readFileSync } from 'node:fs';
const pages = JSON.parse(readFileSync('src/data/approvedHubPages.json', 'utf8'));
const esc = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Mirror ApprovedArthritisHub's renderInlineLinks: [label](/internal-path)
// becomes a link whose visible words are exactly the label, so the static
// body text matches the React page (and any FAQ answer quoting it).
const inline = text => String(text)
  .split(/(\[[^\]]+\]\(\/[^)]+\))/g)
  .map(part => {
    const m = part.match(/^\[([^\]]+)\]\((\/[^)]+)\)$/);
    return m ? `<a href="${esc(m[2])}">${esc(m[1])}</a>` : esc(part);
  })
  .join('');
export const APPROVED_HUB_HEADS = Object.fromEntries(Object.entries(pages).map(([route, page]) => [route, {
  title: page.seoTitle ?? `${page.title} | Living With Arthritis`, description: page.description,
  // Quick Answer routes: static question/answer are the exact visible
  // AnswerBox copy. Other hubs keep title/description as before.
  question: page.quickAnswer?.question ?? page.title,
  answer: page.quickAnswer?.answer ?? page.description,
  about: page.title, breadcrumb: page.title,
  summaryReviewNote: page.note, updatedAt: '2026-11-29', faqs: page.faqs,
  bodyHtml: page.sections.map((s,i) => `<section aria-labelledby="hub-section-${i}"><h2 id="hub-section-${i}">${esc(s.heading)}</h2>${s.paragraphs.map(p => `<p>${inline(p)}</p>`).join('')}${(s.links ?? []).map(l => `<p><a href="${esc(l.href)}">${esc(l.label)}</a></p>`).join('')}${s.sources.length ? `<p>Sources</p><ul>${s.sources.map(x => `<li><a href="${esc(x.url)}">${esc(x.name)}</a></li>`).join('')}</ul>` : ''}</section>`).join(''),
  sources: [...new Map(page.sections.flatMap(s => s.sources).map(s => [s.url,s])).values()],
  relatedLinks: [{href:'/conditions/arthritis',label:'Arthritis guide: types, symptoms, causes and treatment'}, ...Object.entries(pages).filter(([r]) => r !== route).map(([href,p]) => ({href,label:p.title}))],
}]));

// Hub routes take their head data from the approved JSON below, which carries
// only the approved sections. A hub whose React page also renders generated
// blocks (30 Dec 2026: /exercises adds "Exercises by joint and condition" and
// the merged back-condition notes) needs the captured rendered body instead,
// otherwise its static first response does not match the page a reader sees.
export function preferRenderedBody(route, data, renderedBodies, routes) {
  if (!routes || !routes.has(route)) return data;
  const snap = renderedBodies?.[route];
  if (typeof snap !== 'string' || !data || data.noindex) return data;
  return { ...data, bodyHtml: snap };
}
