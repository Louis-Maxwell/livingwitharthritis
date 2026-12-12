import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = readFileSync(
  new URL('../../public/security/weglot-consent.js', import.meta.url),
  'utf8',
);

function createLoader(consent = null) {
  const storage = new Map();
  if (consent !== null) storage.set('lwa_cv3', consent);
  const listeners = new Map();
  const scripts = [];
  const elements = new Map();
  const handlers = new Map();
  let initializations = 0;
  const document = {
    readyState: 'complete',
    head: { appendChild: (script) => scripts.push(script) },
    body: { appendChild: (element) => elements.set(element.id, element) },
    getElementById: (id) => elements.get(id),
    createElement: () => ({
      style: {},
      setAttribute() {},
      remove() { elements.delete(this.id); },
    }),
  };
  vm.runInNewContext(source, {
    document,
    localStorage: { getItem: (key) => storage.get(key) ?? null },
    window: { addEventListener: (name, callback) => listeners.set(name, callback) },
    Weglot: {
      initialize() { initializations += 1; },
      on: (name, callback) => handlers.set(name, callback),
      getCurrentLang: () => 'fr',
    },
  });
  return {
    scripts, elements, handlers,
    get initializations() { return initializations; },
    accept() {
      storage.set('lwa_cv3', JSON.stringify({ p: true }));
      listeners.get('cookie-consent-accepted')();
    },
  };
}

test('Weglot is not loaded without preferences consent', () => {
  for (const consent of [null, '{"p":false}', '{"a":true}', 'invalid']) {
    assert.equal(createLoader(consent).scripts.length, 0);
  }
});

test('preferences consent loads and initializes Weglot only once', () => {
  const loader = createLoader();
  loader.accept();
  loader.accept();
  assert.equal(loader.scripts.length, 1);
  assert.equal(loader.scripts[0].src, 'https://cdn.weglot.com/weglot.min.js');
  loader.scripts[0].onload();
  assert.equal(loader.initializations, 1);
});

test('saved preferences consent starts Weglot on a direct visit', () => {
  const loader = createLoader('{"p":true}');
  assert.equal(loader.scripts.length, 1);
});

test('translation warning is shown once and removed for English', () => {
  const loader = createLoader('{"p":true}');
  loader.scripts[0].onload();
  loader.handlers.get('initialized')();
  loader.handlers.get('languageChanged')('de');
  assert.equal(loader.elements.size, 1);
  loader.handlers.get('languageChanged')('en');
  assert.equal(loader.elements.size, 0);
});
