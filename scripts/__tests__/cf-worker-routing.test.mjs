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
