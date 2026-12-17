import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { anchorTarget, focusTarget } from '../lib/anchor.js';

const doc = (ids) => ({ getElementById: (id) => (ids.includes(id) ? { id } : null) });

test('anchorTarget resolves #main by id', () => {
  assert.deepEqual(anchorTarget('#main', doc(['main'])), { id: 'main' });
});

test('anchorTarget does not throw on hashes that are not valid selectors', () => {
  const d = doc(['1-intro', 'a:b', 'café']);
  assert.deepEqual(anchorTarget('#1-intro', d), { id: '1-intro' });
  assert.deepEqual(anchorTarget('#a:b', d), { id: 'a:b' });
  assert.deepEqual(anchorTarget('#caf%C3%A9', d), { id: 'café' });
  assert.equal(anchorTarget('#%E0%A4%A', d), null);
});

test('anchorTarget ignores empty, bare and non-hash hrefs', () => {
  const d = doc(['main']);
  assert.equal(anchorTarget('#', d), null);
  assert.equal(anchorTarget('', d), null);
  assert.equal(anchorTarget('/en#main', d), null);
  assert.equal(anchorTarget(null, d), null);
  assert.equal(anchorTarget('#missing', d), null);
});

test('focusTarget makes a plain element focusable and focuses it without scrolling', () => {
  const attrs = new Map();
  let opts;
  const el = {
    hasAttribute: (n) => attrs.has(n),
    setAttribute: (n, v) => attrs.set(n, v),
    focus: (o) => { opts = o; },
  };
  focusTarget(el);
  assert.equal(attrs.get('tabindex'), '-1');
  assert.deepEqual(opts, { preventScroll: true });
});

test('focusTarget keeps an existing tabindex', () => {
  const attrs = new Map([['tabindex', '0']]);
  const el = { hasAttribute: (n) => attrs.has(n), setAttribute: (n, v) => attrs.set(n, v), focus: () => {} };
  focusTarget(el);
  assert.equal(attrs.get('tabindex'), '0');
});

test('the built <main id="main"> takes focus from the skip link (tabindex="-1")', () => {
  const FILE = '.next/server/app/en.html';
  const html = existsSync(FILE) ? readFileSync(FILE, 'utf8') : '';
  assert.ok(html.length > 0, `${FILE} missing (run npm run build:next first)`);
  assert.match(html, /<main id="main" tabindex="-1">/);
  assert.match(html, /<a class="skip" href="#main">/);
});
