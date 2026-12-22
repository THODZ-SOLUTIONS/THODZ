import test from 'node:test';
import assert from 'node:assert/strict';
import { localeSwitchHref, htmlAttrs } from '../lib/locale-links.js';

test('localeSwitchHref swaps the locale segment and keeps the rest', () => {
  assert.equal(localeSwitchHref('/fr/work/sahafood', 'ar'), '/ar/work/sahafood');
  assert.equal(localeSwitchHref('/ar/blog/x', 'en'), '/en/blog/x');
});

test('localeSwitchHref handles the locale root', () => {
  assert.equal(localeSwitchHref('/en', 'fr'), '/fr');
  assert.equal(localeSwitchHref('/en/', 'fr'), '/fr');
});

test('htmlAttrs: Arabic is rtl, the rest ltr', () => {
  assert.deepEqual(htmlAttrs('ar'), { lang: 'ar', dir: 'rtl' });
  assert.deepEqual(htmlAttrs('en'), { lang: 'en', dir: 'ltr' });
  assert.deepEqual(htmlAttrs('fr'), { lang: 'fr', dir: 'ltr' });
});

test('localeCookie: NEXT_LOCALE, path /, one year', async () => {
  const { localeCookie } = await import('../lib/locale-links.js');
  const c = localeCookie('fr');
  assert.match(c, /^NEXT_LOCALE=fr;/);
  assert.match(c, /path=\//);
  assert.match(c, /max-age=31536000/);
});

import { existsSync, readFileSync } from 'node:fs';
import { localeAvailability } from '../lib/locale-availability.js';
import { getPostSlugs, getPublishedPostLocales } from '../lib/blog.js';

const av = localeAvailability();
const bilingual = getPostSlugs().find((s) => getPublishedPostLocales(s).join() === 'en,fr');
const enOnly = 'before-you-write-a-line-of-flutter';

test('language links fall back to a page that exists', () => {
  assert.deepEqual(getPublishedPostLocales(enOnly), ['en']);
  assert.equal(localeSwitchHref('/en/blog', 'ar', av), '/ar');
  assert.equal(localeSwitchHref('/fr/blog', 'ar', av), '/ar');
  assert.equal(localeSwitchHref(`/fr/blog/${bilingual}`, 'ar', av), '/ar');
  assert.equal(localeSwitchHref(`/en/blog/${enOnly}`, 'fr', av), '/fr/blog');
  assert.equal(localeSwitchHref(`/en/blog/${bilingual}`, 'fr', av), `/fr/blog/${bilingual}`);
  assert.equal(localeSwitchHref('/en/blog', 'fr', av), '/fr/blog');
  assert.equal(localeSwitchHref('/fr/work/sadjia-ceram', 'ar', av), '/ar/work/sadjia-ceram');
  assert.equal(localeSwitchHref('/fr/work/sadjia-ceram', 'ar'), '/ar/work/sadjia-ceram');
});

test('built /en/blog offers no /ar/blog link', () => {
  const p = '.next/server/app/en/blog.html';
  assert.ok(existsSync(p));
  assert.ok(!readFileSync(p, 'utf8').includes('href="/ar/blog'));
});

test('localeSwitchHref on the 404 goes to each language home', () => {
  assert.equal(localeSwitchHref('/fr/no-such-page', 'ar', null, true), '/ar');
  assert.equal(localeSwitchHref('/en/work/missing', 'en', { '/blog': ['en'] }, true), '/en');
});
