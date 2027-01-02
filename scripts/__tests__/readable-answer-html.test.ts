// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { JSDOM } from 'jsdom';
import { readableParagraphs } from '../../src/lib/readableParagraphs.mjs';
import { buildStaticArticleInner } from '../static-article-html.mjs';
describe('static answer readability matches the hydrated formatter', () => {
  it('preserves full answer text and uses the same paragraph groups', () => {
    // Synthetic long answer: since AEO completion (28 Dec 2026) no blog
    // direct_answer exceeds the paragraph-split threshold.
    const answer = Array.from({length: 12}, (_, i) => `Sentence number ${i + 1} explains one part of the answer in plain words for readers.`).join(' ');
    const html = buildStaticArticleInner({ title: 'Test guide', answer, article: { title: 'Test guide', content: '<p>A separate body paragraph.</p>' } });
    const doc = new JSDOM(html).window.document;
    const paras = [...doc.querySelectorAll('.answer-box blockquote > p')].slice(1).map(p => p.textContent);
    expect(paras).toEqual(readableParagraphs(answer));
    expect(paras.length).toBeGreaterThan(1);
  });
});
