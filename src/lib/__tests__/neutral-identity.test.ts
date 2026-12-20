// @vitest-environment jsdom
import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { neutralBlogIdentity, neutralIdentityText } from '../neutralIdentity.mjs';
// @ts-expect-error Plain Node build module.
import { buildStaticArticleInner, embedArticleJson } from '../../../scripts/static-article-html.mjs';
import { readEmbeddedBlogArticle } from '../embeddedBlogArticle';

const sentence = 'Living With Arthritis is independent of Arthritis UK, formerly Versus Arthritis.';
const neutral = 'Living With Arthritis is an independent charity, not part of any other arthritis organisation.';

describe('exact LWA identity clauses', () => {
  it('changes the owned sentence, never a named source, advice or URL', () => {
    const citation = 'Arthritis UK: Exercise https://www.arthritis-uk.org/exercise/';
    expect(neutralIdentityText(`${sentence} ${citation}`)).toBe(`${neutral} ${citation}`);
    expect(neutralIdentityText('Arthritis UK recommends exercise. Versus Arthritis research.')).toBe('Arthritis UK recommends exercise. Versus Arthritis research.');
    expect(neutralIdentityText('Other Charity is independent of Arthritis UK.')).toBe('Other Charity is independent of Arthritis UK.');
  });

  it('is idempotent and preserves all article facts outside four display fields', () => {
    let changed = 0;
    for (const file of readdirSync('src/content/blog/posts').filter(f => f.endsWith('.json'))) {
      const post = JSON.parse(readFileSync(`src/content/blog/posts/${file}`, 'utf8'));
      const result = neutralBlogIdentity(post);
      if (JSON.stringify(result) !== JSON.stringify(post)) changed++;
      expect(neutralBlogIdentity(result)).toEqual(result);
      const outside = (p: Record<string, unknown>) => Object.fromEntries(Object.entries(p).filter(([k]) => !['content', 'direct_answer', 'excerpt', 'meta_description'].includes(k)));
      expect(outside(result)).toEqual(outside(post));
      expect(JSON.stringify(result).match(/https?:[^\s"<>]+/g)).toEqual(JSON.stringify(post).match(/https?:[^\s"<>]+/g));
    }
    // 275 -> 272 on 20 December 2026: three of the six clinically reviewed
    // replacement articles already use neutral identity wording, so the
    // transform no longer changes them.
    expect(changed).toBe(272);
  });

  it('keeps static HTML and embedded runtime payload aligned', () => {
    const article = { slug: 'identity-example', title: 'Example guide', content: `<p>${sentence}</p>`, citations: [{ name: 'Arthritis UK: Exercise', url: 'https://www.arthritis-uk.org/exercise/' }] };
    const html = buildStaticArticleInner({ article });
    expect(html).toContain(neutral);
    expect(html).toContain('Arthritis UK: Exercise');
    expect(html).toContain('https://www.arthritis-uk.org/exercise/');
    document.body.innerHTML = embedArticleJson('<html><body></body></html>', article);
    expect(readEmbeddedBlogArticle<typeof article>(document, article.slug)?.content).toBe(`<p>${neutral}</p>`);
  });
});
