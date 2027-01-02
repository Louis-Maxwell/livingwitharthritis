import { describe, expect, it } from 'vitest';
// @ts-expect-error plain mjs helper
import { minifyHtml } from '../minify-html.mjs';

describe('minifyHtml', () => {
  it('strips comments, compacts JSON-LD and inter-tag whitespace', () => {
    const out = minifyHtml('<html>\n  <!-- note -->\n  <head><script type="application/ld+json">{\n "@type": "WebPage"\n}</script></head>\n  <body><h1>Hi there</h1>  <p>Keep  spaces</p></body></html>');
    expect(out).not.toContain('note');
    expect(out).toContain('{"@type":"WebPage"}');
    expect(out).toContain('<h1>Hi there</h1><p>Keep  spaces</p>');
  });
  it('drops redundant void-element slashes without touching text', () => {
    const out = minifyHtml('<head><meta name="robots" content="index, follow" /><link rel="canonical" href="https://livingwitharthritis.org.uk/" /></head><body><p>a / b</p><br /></body>');
    expect(out).toContain('<meta name="robots" content="index, follow">');
    expect(out).toContain('<p>a / b</p><br>');
  });
  it('preserves pre content', () => {
    expect(minifyHtml('<pre>  a\n  b</pre>')).toContain('<pre>  a\n  b</pre>');
  });
});
