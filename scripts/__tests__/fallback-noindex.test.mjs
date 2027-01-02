// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { JSDOM } from 'jsdom';
import { routePatterns, knownPathPatterns, injectFallbackNoindex, buildFallbackScript } from '../lib/fallback-noindex.mjs';

const SHELL = `<!DOCTYPE html><html><head><title>Home</title><meta name="robots" content="index, follow" /><link rel="canonical" href="https://livingwitharthritis.org.uk/" /></head><body></body></html>`;
const patterns = routePatterns(['/', '*', '/conditions/arthritis', '/blog/:slug', '/admin/*', '/arthritis']);

function robotsAt(path) {
  const dom = new JSDOM(SHELL.replace('</head>', `${buildFallbackScript(patterns)}</head>`), { url: `https://livingwitharthritis.org.uk${path}`, runScripts: 'dangerously' });
  const d = dom.window.document;
  return { robots: [...d.querySelectorAll('meta[name="robots"]')].map((m) => m.content), canonical: !!d.querySelector('link[rel="canonical"]') };
}

describe('fallback shell noindex guard', () => {
  it('keeps the homepage indexable', () => {
    expect(robotsAt('/')).toEqual({ robots: ['index, follow'], canonical: true });
  });
  it.each(['/conditions/arthritis', '/conditions/arthritis/', '/blog/some-post', '/admin/users', '/arthritis'])('keeps known route %s untouched', (p) => {
    expect(robotsAt(p).robots).toEqual(['index, follow']);
  });
  it.each(['/zz-nope-123', '/conditions/arthritis/extra', '/blog/a/b'])('marks unknown %s noindex and drops canonical', (p) => {
    const dom = new JSDOM(SHELL.replace('</head>', `${buildFallbackScript(patterns)}</head>`), { url: `https://livingwitharthritis.org.uk${p}`, runScripts: 'dangerously' });
    const d = dom.window.document;
    expect({ robots: [...d.querySelectorAll('meta[name="robots"]')].map((m) => m.content), canonical: !!d.querySelector('link[rel="canonical"]') }).toEqual({ robots: ['noindex, follow'], canonical: false });
    expect(d.title).toBe('Page Not Found (404) | Living With Arthritis');
  });
  it('ships as an external same-origin file allowed by script-src self, no inline hash', () => {
    const shell = SHELL.replace('<head>', `<head><meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; object-src 'none'" />`);
    const html = injectFallbackNoindex(shell, patterns, '/security/fallback-noindex.js?v=abc123');
    const dom = new JSDOM(html);
    const script = dom.window.document.querySelector('#fallback-noindex');
    expect(script.getAttribute('src')).toBe('/security/fallback-noindex.js?v=abc123');
    expect(script.textContent).toBe('');
    const policy = dom.window.document.querySelector('meta[http-equiv]').content;
    expect(policy).toContain("script-src 'self'");
    expect(policy).not.toContain('sha256-');
    expect(policy).not.toContain('unsafe-inline');
    // The route list no longer inflates shell HTML.
    expect(html.length).toBeLessThan(shell.length + 200);
    expect(injectFallbackNoindex(html, patterns, '/security/fallback-noindex.js?v=abc123')).toBe(html);
  });
  it('escapes less-than signs so route data cannot terminate the generated script', () => {
    const html = buildFallbackScript(['</script><script id="unexpected">alert(1)</script>']);
    const dom = new JSDOM(html);
    expect(dom.window.document.scripts).toHaveLength(1);
    expect(dom.window.document.querySelector('#unexpected')).toBeNull();
    expect(dom.window.document.scripts[0].textContent).toContain('\\u003c/script>');
  });
  it('replaces an existing guard regardless of attribute order or quoting', () => {
    const html = SHELL.replace('</head>', "<script data-old='yes' id='fallback-noindex'>old()</script></head>");
    const result = injectFallbackNoindex(html, patterns);
    const dom = new JSDOM(result);
    expect(dom.window.document.querySelectorAll('#fallback-noindex')).toHaveLength(1);
    expect(result).not.toContain('old()');
    expect(injectFallbackNoindex(result, patterns)).toBe(result);
  });
  it('is idempotent', () => {
    const once = injectFallbackNoindex(SHELL, patterns);
    expect(injectFallbackNoindex(once, patterns)).toBe(once);
  });
});

describe('exact-path fallback guard', () => {
  const exact = knownPathPatterns(
    ['/conditions/arthritis', '/blog/pip-for-arthritis-uk', '/guides/can-exercise-make-osteoarthritis-worse'],
    ['/admin', '/auth'],
  );

  function robotsAt(path) {
    const dom = new JSDOM(SHELL.replace('</head>', `${buildFallbackScript(exact)}</head>`), { url: `https://livingwitharthritis.org.uk${path}`, runScripts: 'dangerously' });
    const d = dom.window.document;
    return { robots: [...d.querySelectorAll('meta[name="robots"]')].map((m) => m.content), canonical: !!d.querySelector('link[rel="canonical"]') };
  }

  it('keeps prerendered pages and the homepage indexable', () => {
    expect(robotsAt('/')).toEqual({ robots: ['index, follow'], canonical: true });
    expect(robotsAt('/conditions/arthritis').robots).toEqual(['index, follow']);
    expect(robotsAt('/blog/pip-for-arthritis-uk').robots).toEqual(['index, follow']);
    expect(robotsAt('/admin/users').robots).toEqual(['index, follow']);
  });

  it('noindexes unknown blog slugs instead of treating /blog/:slug as known', () => {
    expect(robotsAt('/blog/this-slug-does-not-exist')).toEqual({ robots: ['noindex, follow'], canonical: false });
    expect(robotsAt('/blog/can-exercise-make-osteoarthritis-worse')).toEqual({ robots: ['noindex, follow'], canonical: false });
  });

  it('stores exact routes compactly and still handles trailing slash and case', () => {
    const many = knownPathPatterns(Array.from({ length: 200 }, (_, i) => `/guides/guide-${i}`), ['/admin']);
    const script = buildFallbackScript(many);
    // Regex-per-route encoding cost ~7 extra bytes per route in the shell.
    expect(script.length).toBeLessThan(200 * 25);
    expect(script).not.toContain('^/guides/guide-0');
    expect(robotsAt('/conditions/arthritis/').robots).toEqual(['index, follow']);
    expect(robotsAt('/admin').robots).toEqual(['index, follow']);
    expect(robotsAt('/conditions/arthritis//').robots).toEqual(['noindex, follow']);
  });
});
