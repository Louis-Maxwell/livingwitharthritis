import { stripSupersededBodyReview } from '../blog/recordedReview.mjs';
import {describe,it,expect} from 'vitest';
import post from '@/content/blog/posts/best-plantar-fasciitis-shoes-women-uk.json';
import {headDataFor,rewriteHead} from '../../../scripts/inject-canonicals.mjs';
describe('approved NHS plantar footwear rewrite',()=>{
 it('keeps insoles, diabetes and two-week GP criteria visible',()=>{
  expect(post.content).toContain('insoles');
  expect(post.content).toContain('Tingling, loss of feeling');
  expect(post.content).toContain('when you have diabetes');
  expect(post.content).toContain('two weeks of self-care');
  expect(post.content).toContain('severe, limits normal activities');
 });
 it('uses independent NHS sources without brand superiority or an unsupported source byline',()=>{
  expect(post.content).toContain('There is no verified best brand');
  expect(post.content).toContain('gentle foot and heel stretches');
  expect(post.content).not.toContain('cks.nice.org.uk');
  const allowed = ["nhs.uk", "nice.org.uk", "arthritis-uk.org"];
  expect(post.citations.every(s => {
    const host = new URL(s.url).hostname.replace(/^www\./, "");
    return allowed.some(h => host === h || host.endsWith("." + h));
  })).toBe(true);
  expect(post.reviewed_by).toBe("Louis Maxwell");
  expect(post.editorial_review_note).not.toContain('No independent clinical review');
  const data=headDataFor('/blog/'+post.slug);
  expect((data.article as {content:string}).content).toBe(stripSupersededBodyReview(post.content));
  const html=rewriteHead('<html><head><title>Home</title></head><body><div id="root"></div></body></html>','/blog/'+post.slug);
  expect(html).toContain('When to seek help');
  // Batch 2 changes this body, which supersedes the recorded clinical edition, so the
  // JSON-LD reviewer is legitimately dropped; the visible disclosure must still render.
  expect(html).not.toContain('"reviewedBy"');
  expect(html).toMatch(/clinical review/i);
 });
});
