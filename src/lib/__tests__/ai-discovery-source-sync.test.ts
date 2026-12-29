import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
// @ts-expect-error Node build helper is plain JavaScript.
import { neutralMirrorIdentity } from '../../../scripts/materialize-neutral-identity.mjs';
// @ts-expect-error Node build helper is plain JavaScript.
import { buildDiscovery } from '../../../scripts/generate-ai-discovery.mjs';
// @ts-expect-error Node build helper is plain JavaScript.
import { buildBlogSections, buildHeadDataSections } from '../../../scripts/generate-llms-full.mjs';

const read = (path: string) => readFileSync(path, 'utf8');

describe('source-aligned AI discovery', () => {
  it('materialises only exact identity clauses and is idempotent', () => {
    const citation = 'Arthritis UK: Exercise https://www.arthritis-uk.org/exercise/';
    const input = `We are separate from Arthritis UK and the US Arthritis Foundation. ${citation}`;
    const output = neutralMirrorIdentity(input);
    expect(output).toBe(`We are not part of any other arthritis organisation. ${citation}`);
    expect(neutralMirrorIdentity(output)).toBe(output);
    expect(neutralMirrorIdentity(citation)).toBe(citation);
  });
  it('keeps owned independence wording neutral while retaining external resource names and URLs', () => {
    const overrides = JSON.parse(read('scripts/data/rendered-bodies.overrides.json'));
    for (const route of ['/corporate-giving', '/corporate-partnerships', '/healthcare-professionals', '/press', '/guides/free-arthritis-resources-uk']) {
      const snapshots = JSON.parse(read('scripts/data/rendered-bodies.json'));
      const text = neutralMirrorIdentity(JSON.stringify(overrides[route] ?? snapshots[route]));
      expect(text).toMatch(/not part of any other arthritis organisation/i);
      expect(text).not.toMatch(/independent of (Arthritis UK|Versus Arthritis)/i);
    }
    const resources = read('src/data/freeResourcesFaqs.ts');
    expect(resources).not.toMatch(/Arthritis UK|Versus Arthritis/);
    expect(read('src/pages/guides/NewlyDiagnosed.tsx')).not.toContain('arthritis-uk.org');
    expect(read('public/llms-full.txt')).toContain('https://livingwitharthritis.org.uk/blog/free-arthritis-support-northern-ireland');
  });
  it('keeps the three discovery entry points identical and removes old review guarantees', () => {
    const text = read('public/llms.txt');
    expect(read('public/ai.txt')).toBe(text);
    expect(read('public/.well-known/llms.txt')).toBe(text);
    expect(text).not.toMatch(/gold-pass|free, clinically reviewed guidance|4\/10 pain rule/i);
    expect(text).toContain('Living With Arthritis (charity 1218461)');
    expect(text).toContain('Not part of any other arthritis organisation');
    expect(text).toContain('PH128483');
    expect(text).toContain('not a clinical-review certificate');
  });

  it('uses the latest published answers for corrected articles rather than stale manual summaries', () => {
    const text = read('public/llms-full.txt');
    for (const slug of ['vitamin-d-arthritis-uk', 'turmeric-curcumin-arthritis-evidence', 'arthritis-and-omega-3-fish-oil', 'arthritis-and-weight-loss-uk']) {
      const post = JSON.parse(read(`src/content/blog/posts/${slug}.json`));
      expect(text).toContain(post.direct_answer);
      expect(text).toContain(`https://livingwitharthritis.org.uk/blog/${slug}`);
      // Attested editions supersede the editorial note (recordedReview.mjs strips it).
      const head = JSON.parse(read('scripts/blog-head-data.json'))[`/blog/${slug}`]?.article;
      if (head?.editorial_review_note) expect(text).toContain(head.editorial_review_note);
    }
  });

  it('does not invent a review, author or update date when the source has none', () => {
    const posts = [{ slug: 'vitamin-d-arthritis-uk', title: 'Example', direct_answer: 'Exact source answer.' }];
    const result = buildDiscovery({ posts, routes: {}, priorityAnswers: {} });
    expect(result).toContain('Exact source answer.');
    expect(result).not.toContain('Updated:');
    expect(result).not.toContain('Recorded clinical review:');
    const digest = buildBlogSections(posts).join('\n');
    expect(digest).not.toContain('Last updated:');
    expect(digest).not.toContain('2026-07-01');
  });

  it('keeps CKS-dependent articles as navigation only while source permissions are reviewed', () => {
    const digest = buildBlogSections([{
      slug: 'example-source-review', title: 'Example', direct_answer: 'Restricted-source summary.',
      key_takeaways: ['Restricted-source takeaway.'],
      citations: [{ url: 'https://cks.nice.org.uk/topics/example/', name: 'CKS' }],
    }]).join('\n');
    expect(digest).toContain('https://livingwitharthritis.org.uk/blog/example-source-review');
    expect(digest).not.toContain('Restricted-source');
    expect(digest).not.toContain('cks.nice.org.uk');
    expect(digest).toContain('Navigation only.');
  });

  it('keeps known non-blog CKS dependencies navigation-only too', () => {
    const digest = buildHeadDataSections({ '/conditions/osteoarthritis': {
      title: 'Example', question: 'Question?', answer: 'Unreviewed dependency answer.',
      sources: [{ url: 'https://cks.nice.org.uk/topics/example/' }],
    } }).join('\n');
    expect(digest).toContain('URL: https://livingwitharthritis.org.uk/conditions/osteoarthritis');
    expect(digest).not.toContain('Unreviewed dependency answer.');
    expect(digest).not.toContain('cks.nice.org.uk');
  });

  it('does not duplicate a redirect source or assert MedicalOrganization status', () => {
    const text = read('public/llms.txt');
    expect(text).not.toContain('URL: https://livingwitharthritis.org.uk/blog/knee-exercises-for-osteoarthritis\n');
    const facts = JSON.parse(read('public/answer-engine.json'));
    expect(facts.mainEntity['@type']).not.toContain('MedicalOrganization');
    expect(facts.usageGuidance.reviewStatus).toContain('page-specific');
  });

  it('cites only canonical sitemap pages in ai.txt and answer-engine.json', () => {
    // Discovery files must not send answer engines to redirect sources
    // (e.g. /benefits-pip, /diet, /library/naproxen-adverse) or repeat a
    // Preferred-Cite line; the sitemap is the canonical page list.
    const sitemap = new Set(
      [...read('public/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]),
    );
    const preferred = [...read('public/.well-known/ai.txt').matchAll(/^Preferred-Cite: (\S+)$/gm)]
      .map((m) => m[1]);
    expect(preferred.length).toBeGreaterThan(0);
    expect(new Set(preferred).size).toBe(preferred.length);
    for (const url of preferred) expect(sitemap.has(url), url).toBe(true);

    const facts = JSON.parse(read('public/answer-engine.json'));
    const cited = [
      ...facts.mainEntity.bestSourcePages,
      ...facts.organicKeywordFocus.map((entry: { targetPage: string }) => entry.targetPage),
    ];
    for (const url of cited) expect(sitemap.has(url), url).toBe(true);
    expect(facts.mainEntity.clinician.name).toBe('Louis Maxwell');
    expect(facts.mainEntity.clinician.jobTitle).toEqual(['Operations Director', 'Band 8 Advanced Physiotherapy Practitioner']);
    expect(facts.mainEntity.clinician.identifier).toContain('PH128483');
  });

  it('states the same helpline hours in every discovery file', () => {
    for (const file of ['public/llms.txt', 'public/ai.txt', 'public/.well-known/llms.txt', 'public/.well-known/ai.txt']) {
      expect(read(file), file).toContain('07760 512 084, Monday to Friday, 10am to 4pm');
    }
    const facts = JSON.parse(read('public/answer-engine.json'));
    const hours = facts.mainEntity.contactPoint[0].hoursAvailable[0];
    expect(hours.dayOfWeek).toEqual(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']);
    expect(hours.opens).toBe('10:00');
    expect(hours.closes).toBe('16:00');
    expect(facts.mainEntity.founder.name).toBe('David Williams');
    expect(JSON.stringify(facts.mainEntity.identifier)).toContain('1218461');
  });
});
