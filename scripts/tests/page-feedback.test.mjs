import assert from 'node:assert/strict';
import test from 'node:test';
import { pageFeedbackEmail } from '../../src/lib/pageFeedback.mjs';
import { replaceSeoFallback } from '../static-article-html.mjs';

const base = 'https://livingwitharthritis.org.uk';
const contact = 'info@livingwitharthritis.org.uk';
const page = '/blog/example-guide';
const settings = [base, contact];
const html = '<html><head><title>Test</title></head><body><div id="root"></div></body></html>';

test('information-page draft includes only the public page address', () => {
  for (const path of [page, '/guides/example', '/conditions/osteoarthritis/treatment', '/resource-centre']) {
    const href = new URL(pageFeedbackEmail(path, ...settings));
    assert.equal(href.protocol, 'mailto:');
    assert.equal(href.pathname, contact);
    assert.equal(href.searchParams.get('subject'), 'Feedback on a Living With Arthritis page');
    assert.match(href.searchParams.get('body'), /^Page: https:\/\/livingwitharthritis\.org\.uk\//);
    assert.ok(href.searchParams.get('body').includes(`${base}${path}\n`));
  }
});

test('no draft for private/tool paths, external addresses, search parameters or fragments', () => {
  for (const path of ['/', '/contact', '/corrections-policy', '/self-assessment', '/admin', '/tools/flare-plan-builder', '/blog/example?id=42', '/blog/example#detail', '/blog/%0A', '//example.org', '/blogs/typo']) {
    assert.equal(pageFeedbackEmail(path, ...settings), null, path);
  }
});

test('static HTML supplies a corrections link for public content without changing article markup', () => {
  const article = '<article><h1>Example</h1></article>';
  const rendered = replaceSeoFallback(html, article, { route: page });
  assert.ok(rendered.includes(article));
  assert.match(rendered, /aria-label="Help us improve this page"/);
  assert.match(rendered, /href="\/corrections-policy"/);
  assert.doesNotMatch(replaceSeoFallback(html, article, { route: '/' }), /Help us improve this page/);
});
