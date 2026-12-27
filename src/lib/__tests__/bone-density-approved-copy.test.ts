import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PAGE_AEO } from '@/data/page-aeo';
import { buildJsonLd, headDataFor, rewriteHead } from '../../../scripts/inject-canonicals.mjs';

const route = '/guides/bone-density-osteoporosis';
const url = `https://livingwitharthritis.org.uk${route}`;
const outdated = /25 µg\/day if deficient|T-score is below -2\.5|without damaging joints|Medically reviewed by|all women over 65|If your FRAX score is high/;
const read = (path: string) => readFileSync(path, 'utf8');

describe('approved standalone bone-density wording', () => {
  it('renders the revised copy, citations and original canonical in initial HTML without the previous review claim', () => {
    const head = headDataFor(route);
    const html = rewriteHead(read('index.html'), route);
    expect(html).toContain(`rel="canonical" href="${url}"`);
    expect(html).not.toMatch(outdated);
    expect(html).not.toContain('content="noindex');
    expect(html).toContain('A fracture-risk assessment is a separate step.');
    expect(html).toContain('T-score of -2.5 or lower');
    expect(html).toContain('A routine supplement may not treat a deficiency.');
    expect(html).toContain('Do not stop or change your steroid tablets without advice from your prescriber.');
    expect(html).toContain('https://www.nice.org.uk/guidance/ng259/chapter/fragility-fracture-risk-assessment');
    expect(html).toContain('https://www.nhs.uk/medicines/colecalciferol/how-and-when-to-take-colecalciferol/');
    expect(head.faqs).toHaveLength(11);
    expect(JSON.stringify(buildJsonLd(route, url, head))).not.toMatch(/reviewedBy|lastReviewed/);
  });

  it('keeps runtime summaries and the public text feed in step with initial HTML', () => {
    const head = headDataFor(route);
    const app = read('src/pages/guides/BoneDensityOsteoporosis.tsx');
    const feed = read('public/llms-full.txt').split(`URL: ${url}\n`)[1]?.split('\n## ')[0];
    expect(PAGE_AEO[route].answer).toEqual(head.answer);
    expect(PAGE_AEO[route].takeaways).toEqual(head.keyTakeaways);
    expect(PAGE_AEO[route].reviewer).toBeUndefined();
    expect(app).not.toMatch(outdated);
    expect(app).not.toContain('MedicalReviewBadge');
    expect(feed).not.toMatch(outdated);
    expect(feed).toContain(head.answer);
    const faqs = head.faqs;
    if (!Array.isArray(faqs)) throw new Error("Missing standalone guide FAQs");
    for (const { a } of faqs) {
      expect(app).toContain(a);
      expect(feed).toContain(a);
    }
  });
});
