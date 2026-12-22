import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import pages from '@/data/approvedHubPages.json';
import smoothie from '@/content/blog/posts/anti-inflammatory-smoothie-recipes.json';

const hubSource = readFileSync('src/pages/ApprovedArthritisHub.tsx', 'utf8');

describe('Set A internal links on unchanged words (11 Dec 2026)', () => {
  it('links the existing word "swimming" on /exercises without changing the sentence', () => {
    const paragraph = pages['/exercises'].sections[1].paragraphs[0];
    expect(paragraph).toContain('[swimming](/blog/swimming-exercises-hip-osteoarthritis)');
    const visible = paragraph.replace('[swimming](/blog/swimming-exercises-hip-osteoarthritis)', 'swimming');
    expect(visible).toContain('Walking, swimming, cycling or a seated routine may be options');
  });
  it('is the only markdown-style link in the hub data, so rendering is unchanged elsewhere', () => {
    const all = JSON.stringify(pages);
    expect(all.match(/\[[^\]]+\]\(\/[^)]+\)/g)).toHaveLength(1);
  });
  it('renders inline links only for internal absolute paths', () => {
    expect(hubSource).toContain('renderInlineLinks');
    expect(hubSource).toContain('{renderInlineLinks(paragraph)}');
    expect(hubSource).toContain('to={m[2]}');
  });
  it('links the existing phrase "Mediterranean-style pattern" in the smoothie article', () => {
    const c = smoothie.content;
    expect(c).toContain('<a href="/guides/mediterranean-diet-vs-anti-inflammatory-diet">Mediterranean-style pattern</a>');
    expect(c.match(/Mediterranean-style pattern/g)).toHaveLength(1);
    expect(c).toContain('NICE NG100, recommendation 1.8.8');
  });
});
