import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { JSDOM } from 'jsdom';
import { PET_ARTICLES } from '../../src/data/pets-arthritis.generated.ts';
import { rewriteHead, headDataFor } from '../inject-canonicals.mjs';

const template = readFileSync('index.html', 'utf8');

function staticArticle(route) {
  const { window } = new JSDOM(rewriteHead(template, route));
  try {
    const article = window.document.querySelector('#static-main-content #static-article');
    assert.ok(article, route);
    return [...article.querySelectorAll('h1, h2, h3')].map((el) => [el.tagName, el.textContent]);
  } finally {
    window.close();
  }
}

test('pet guide fallback uses the rendered title and keeps the FAQ question once', () => {
  for (const { slug, title } of PET_ARTICLES) {
    const route = `/pets/${slug}`;
    const headings = staticArticle(route);
    assert.deepEqual(headings.filter(([tag]) => tag === 'H1'), [['H1', title]], route);
    const question = headDataFor(route).question;
    assert.ok(question, route);
    assert.deepEqual(headings.filter(([, text]) => text === question), [['H3', question]], route);
  }
});

test('pet hub and linked supplements guide retain normal static heading precedence', () => {
  for (const route of ['/pets', '/guides/dog-arthritis-supplements-vs-prescription']) {
    const data = headDataFor(route);
    assert.deepEqual(staticArticle(route).filter(([tag]) => tag === 'H1'), [['H1', data.article?.title || data.question || data.title]], route);
  }
});
