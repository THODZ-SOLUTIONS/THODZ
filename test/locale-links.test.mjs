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
