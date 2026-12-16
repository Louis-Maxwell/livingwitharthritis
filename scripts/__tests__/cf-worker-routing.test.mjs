import { describe, expect, it, beforeAll } from 'vitest';

let worker;

beforeAll(async () => {
  globalThis.fetch = async () => new Response('<title>Home</title>', { status: 200, headers: { 'content-type': 'text/html' } });
  worker = (await import('../../cloudflare/worker.js')).default;
});

function request(path, method = 'GET') {
  return new Request(`https://livingwitharthritis.org.uk${path}`, { method });
}

describe('edge worker routing (report mode)', () => {
  it('would 404 an unknown path and would not copy that decision onto a real page', async () => {
    const unknown = await worker.fetch(request('/this-should-404-xyz'));
    expect(unknown.headers.get('x-lwa-edge')).toBe('would-404');
    expect(unknown.status).toBe(200);
    const blog = await worker.fetch(request('/blog/category/unknown'));
    expect(blog.headers.get('x-lwa-edge')).toBe('would-404');
    const locale = await worker.fetch(request('/es/this-page-is-not-real'));
    expect(locale.headers.get('x-lwa-edge')).toBe('would-404');
    const localeStub = await worker.fetch(request('/es'));
    expect(localeStub.headers.get('x-lwa-edge')).toBe('would-301 /');
    const home = await worker.fetch(request('/'));
    expect(home.headers.get('x-lwa-edge')).toBeNull();
  });

  it('passes the six new indexable routes through without redirect or 404', async () => {
    for (const path of ['/arthritis-support/bristol', '/arthritis-support/liverpool', '/uk/bristol/physiotherapy', '/uk/london/waiting-list-help', '/exercises/knee/for/osteoarthritis', '/exercises/ankle/for/fibromyalgia']) {
      const res = await worker.fetch(request(path));
      expect(res.status, path).toBe(200);
      expect(res.headers.get('x-lwa-edge'), path).toBeNull();
    }
  });

  it('would redirect /index.html and a known mixed-case path', async () => {
    const index = await worker.fetch(request('/index.html'));
    expect(index.headers.get('x-lwa-edge')).toBe('would-301 /');
    const about = await worker.fetch(request('/About'));
    expect(about.headers.get('x-lwa-edge') || '').toMatch(/^would-301 /);
  });
});
