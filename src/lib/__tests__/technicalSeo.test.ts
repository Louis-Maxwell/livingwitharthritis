import { describe, expect, it } from 'vitest';
import { canonicalPath, cleanBrand, cleanJsonLd, distinctSeoTitle,
  breadcrumbListItems, buildShareLinks, fitSeoDescription, isHealthAdviceGuide } from '../technicalSeo.mjs';
import { resolveSeoRedirect } from '../seoRedirects';

describe('technical SEO rules', () => {
  it('uses the exact trademark without a regional brand suffix', () => {
    expect(cleanBrand('Living With Arthritis UK')).toBe('Living With Arthritis');
  });
  it('removes query strings from canonical and share paths', () => {
    expect(canonicalPath('/benefits-pip?utm_source=print#claim')).toBe('/benefits-pip');
  });
  it('gives every breadcrumb ListItem a name and an item URL', () => {
    const items = breadcrumbListItems([
      { name: 'Home', item: 'https://livingwitharthritis.org.uk/' },
      { item: 'https://livingwitharthritis.org.uk/guides/diet' },
      { name: '   ', item: 'https://livingwitharthritis.org.uk/faq/is-arthritis-a-disability' },
    ]);
    expect(items).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://livingwitharthritis.org.uk/' },
      { '@type': 'ListItem', position: 2, name: 'Diet', item: 'https://livingwitharthritis.org.uk/guides/diet' },
      { '@type': 'ListItem', position: 3, name: 'Is Arthritis A Disability', item: 'https://livingwitharthritis.org.uk/faq/is-arthritis-a-disability' },
    ]);
    expect(cleanJsonLd({
      '@type': 'BreadcrumbList',
      itemListElement: [{ '@type': 'ListItem', position: 1, item: 'https://livingwitharthritis.org.uk/blog' }],
    }).itemListElement[0]).toMatchObject({ name: 'Blog', item: 'https://livingwitharthritis.org.uk/blog' });
  });
  it('omits reviewedBy when the reviewer is the same person as the author', () => {
    expect(cleanJsonLd({
      '@type': 'MedicalWebPage',
      author: { '@type': 'Person', name: 'Louis Maxwell' },
      reviewedBy: { '@type': 'Person', name: 'Louis Maxwell' },
    })).toEqual({
      '@type': 'MedicalWebPage',
      author: { '@type': 'Person', name: 'Louis Maxwell' },
    });
  });
  it('removes speakable from the site and search-action graph', () => {
    expect(cleanJsonLd({ '@type': 'WebSite', speakable: {},
      potentialAction: { '@type': 'SearchAction', speakable: {} } }))
      .toEqual({ '@type': 'WebSite', potentialAction: { '@type': 'SearchAction' } });
  });
  it('keeps the reader headline untouched and search title within 60 characters', () => {
    const headline = 'Best Exercises for Osteoarthritis Knee Pain at Home';
    const title = distinctSeoTitle(headline, headline);
    expect(title).toBe(headline);
    expect(title.length).toBeLessThanOrEqual(60);
  });
  it('does not drop words to force a | Guide suffix', () => {
    const headline = 'Rheumatoid Arthritis Diet: Foods, Meal Ideas and Limits';
    const title = distinctSeoTitle(headline, headline);
    expect(title).toBe(headline);
    expect(title).not.toMatch(/and \| Guide$/);
    expect(title.length).toBeLessThanOrEqual(60);
  });
  it('does not append a | Guide suffix', () => {
    const headline = 'TENS for Arthritis: Does It Help?';
    expect(distinctSeoTitle(headline, headline)).toBe(
      'TENS for Arthritis: Does It Help?',
    );
  });
  it('provides the six requested sharing actions including separate copy control', () => {
    expect(buildShareLinks('/guides/benefits-pip?utm_source=x', 'PIP guide')
      .map((link) => link.label)).toEqual(['Facebook', 'WhatsApp', 'Pinterest', 'LinkedIn', 'X']);
    for (const link of buildShareLinks('/guides/benefits-pip?utm_source=x', 'PIP guide')) {
      expect(decodeURIComponent(link.href)).toContain('https://livingwitharthritis.org.uk/guides/benefits-pip');
      expect(link.href).not.toContain('utm_source');
    }
  });
  it('marks exercise, condition and self-management guides as health advice', () => {
    expect(isHealthAdviceGuide('/guides/hip-exercises-for-osteoarthritis')).toBe(true);
    expect(isHealthAdviceGuide('/guides/knee-exercises-for-osteoarthritis')).toBe(true);
    expect(isHealthAdviceGuide('/guides/newly-diagnosed')).toBe(true);
    expect(isHealthAdviceGuide('/guides/heat-vs-cold-arthritis-pain')).toBe(true);
    expect(isHealthAdviceGuide('/treatments/drug-guide')).toBe(true);
    expect(isHealthAdviceGuide('/guides/benefits-pip')).toBe(false);
    expect(isHealthAdviceGuide('/guides/blue-badge-vs-disability-parking')).toBe(false);
    expect(isHealthAdviceGuide('/guides')).toBe(false);
    expect(isHealthAdviceGuide('/about')).toBe(false);
    expect(isHealthAdviceGuide('/donate')).toBe(false);
  });
  it('never truncates a description onto a dangling question word', () => {
    const fitted = fitSeoDescription(
      'Compare the main sources of free PIP guidance in the UK: Living With Arthritis, Citizens Advice, Arthritis UK, Turn2us and Disability Rights UK, plus how the PIP assessment process works for arthritis.',
    );
    expect(fitted.length).toBeLessThanOrEqual(155);
    expect(fitted).not.toMatch(/\b(?:how|what|who|explaining)$/);
  });
  it.each([
    ['/pip', '/guides/benefits-pip'],
    ['/authors/louis-maxwell', '/authors/maxwell'],
    ['/blog/knee-arthritis-exercises', '/guides/knee-exercises-for-osteoarthritis'],
    ['/blog/knee-arthritis-exercises-uk', '/guides/knee-exercises-for-osteoarthritis'],
  ])('resolves obsolete path %s to %s', (from, to) => {
    expect(resolveSeoRedirect(from)).toBe(to);
  });
});