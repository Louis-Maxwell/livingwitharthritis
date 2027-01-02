import { describe, expect, it, beforeAll } from 'vitest';

let worker;

beforeAll(async () => {
  globalThis.fetch = async () => new Response('<title>Home</title>', { status: 200, headers: { 'content-type': 'text/html' } });
  worker = (await import('../../cloudflare/worker.js')).default;
});

function request(path, method = 'GET') {
  return new Request(`https://livingwitharthritis.org.uk${path}`, { method });
}

describe('edge worker routing (enforce mode)', () => {
  it('returns a true 404 with a helpful noindex page for unknown paths', async () => {
    for (const path of ['/this-should-404-xyz', '/blog/category/unknown', '/es/this-page-is-not-real', '/blog/no-such-post-xyz']) {
      const res = await worker.fetch(request(path));
      expect(res.status, path).toBe(404);
      const body = await res.text();
      expect(body).toContain('Page Not Found (404) | Living With Arthritis');
      expect(body).toContain('noindex, nofollow');
      expect(body).toContain('href="/search"');
      expect(body).not.toContain('<title>Home</title>');
    }
  });

  it('passes real pages through untouched', async () => {
    for (const path of ['/', '/events', '/volunteer', '/advocacy', '/research', '/guides/insurance-coverage', '/conditions/arthritis', '/about']) {
      const res = await worker.fetch(request(path));
      expect(res.status, path).toBe(200);
      expect(res.headers.get('x-lwa-edge'), path).toBeNull();
    }
  });

  it('301s /index.html, mixed-case and trailing-slash duplicates to the canonical URL', async () => {
    const index = await worker.fetch(request('/index.html'));
    expect(index.status).toBe(301);
    expect(index.headers.get('location')).toBe('/');
    const about = await worker.fetch(request('/About'));
    expect(about.status).toBe(301);
    expect(about.headers.get('location')).toBe('/about');
    const slash = await worker.fetch(request('/about/'));
    expect(slash.status).toBe(301);
    expect(slash.headers.get('location')).toBe('/about');
    const both = await worker.fetch(request('/Conditions/Arthritis/?utm_source=test'));
    expect(both.status).toBe(301);
    expect(both.headers.get('location')).toBe('/conditions/arthritis?utm_source=test');
  });

  it('serves the current entry asset at a stale hashed entry URL', async () => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = async (input) => {
      const url = new URL(typeof input === 'string' || input instanceof URL ? input : input.url);
      if (url.pathname === '/assets/index-U1-QzTb3.js') {
        return new Response('not found', { status: 404 });
      }
      if (url.pathname === '/') {
        return new Response(
          '<script type="module" src="/assets/index-Current1.js"></script>' +
            '<link rel="stylesheet" href="/assets/index-Current1.css">',
          { status: 200, headers: { 'content-type': 'text/html' } },
        );
      }
      if (url.pathname === '/assets/index-Current1.js') {
        return new Response('current-entry', {
          status: 200,
          headers: { 'content-type': 'text/javascript', 'cache-control': 'public, max-age=31536000, immutable' },
        });
      }
      if (url.pathname === '/assets/index-OldCss1.css') {
        return new Response('not found', { status: 404 });
      }
      if (url.pathname === '/assets/index-Current1.css') {
        return new Response('current-css', { status: 200, headers: { 'content-type': 'text/css' } });
      }
      return new Response('unexpected', { status: 500 });
    };
    try {
      const js = await worker.fetch(request('/assets/index-U1-QzTb3.js'));
      expect(js.status).toBe(200);
      expect(await js.text()).toBe('current-entry');
      expect(js.headers.get('x-lwa-edge')).toBe('stale-asset-fallback');
      expect(js.headers.get('cache-control')).toBe('no-cache');

      const css = await worker.fetch(request('/assets/index-OldCss1.css'));
      expect(css.status).toBe(200);
      expect(await css.text()).toBe('current-css');
      expect(css.headers.get('content-type')).toContain('text/css');
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it('passes a current entry asset through without the stale fallback', async () => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = async () => new Response('live-entry', { status: 200 });
    try {
      const res = await worker.fetch(request('/assets/index-Current1.js'));
      expect(res.status).toBe(200);
      expect(await res.text()).toBe('live-entry');
      expect(res.headers.get('x-lwa-edge')).toBeNull();
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it('301s pattern redirect sources to their hub instead of 404ing them', async () => {
    const city = await worker.fetch(request('/arthritis-support/london/osteoarthritis'));
    expect(city.status).toBe(301);
    expect(city.headers.get('location')).toBe('/arthritis-support/london');
    const product = await worker.fetch(request('/product/comp-1'));
    expect(product.status).toBe(301);
    expect(product.headers.get('location')).toBe('/supplements');
    const exercise = await worker.fetch(request('/exercises/elbow/for/osteoarthritis'));
    // Invalid joint (not in the 6 real joints) with no redirect rule left:
    // a true 404 now that valid exercise×condition pages serve directly.
    expect(exercise.status).toBe(404);
    // Locale roots are explicit 301s to the English homepage in _redirects.
    const locale = await worker.fetch(request('/es'));
    expect(locale.status).toBe(301);
    expect(locale.headers.get('location')).toBe('/');
  });
});
