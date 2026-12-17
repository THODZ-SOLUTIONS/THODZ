import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveRequest, RETIRED_LOCALES } from '../lib/redirects.js';

const req = (pathname, extra = {}) =>
  resolveRequest({ pathname, search: '', host: 'thodz.com', cookieLocale: undefined, acceptLanguage: '', ...extra });
const to = (location) => ({ status: 308, location });
const temp = (location) => ({ status: 307, location });

test('retired locales go to English in one hop', () => {
  assert.deepEqual(RETIRED_LOCALES, ['es', 'de', 'nl', 'ja', 'pt']);
  for (const l of RETIRED_LOCALES) {
    assert.deepEqual(req(`/${l}/work/sahafood`), to('/en/work/sahafood'));
  }
  assert.deepEqual(req('/pt'), to('/en'));
});

test('retired landing pages go to the locale home', () => {
  assert.deepEqual(req('/fr/nearshore-development-algeria'), to('/fr'));
  assert.deepEqual(req('/en/hire-full-stack-developers'), to('/en'));
});

test('retired case studies go to the work index', () => {
  assert.deepEqual(req('/en/work/boonka'), to('/en/work'));
  assert.deepEqual(req('/ar/work/giftili'), to('/ar/work'));
});

test('www goes to the apex, absolute', () => {
  assert.deepEqual(req('/fr/about', { host: 'www.thodz.com' }), to('https://thodz.com/fr/about'));
});

test('unprefixed paths negotiate: header, cookie, default', () => {
  assert.deepEqual(req('/work/sahafood', { acceptLanguage: 'de-DE,de;q=0.9' }), temp('/en/work/sahafood'));
  assert.deepEqual(req('/work/sahafood', { cookieLocale: 'ar' }), temp('/ar/work/sahafood'));
  assert.deepEqual(req('/work/sahafood', { acceptLanguage: 'fr-FR' }), temp('/fr/work/sahafood'));
  assert.deepEqual(req('/'), temp('/en'));
  assert.deepEqual(req('/work/sahafood/', { host: 'www.thodz.com' }), temp('https://thodz.com/en/work/sahafood'));
});

test('admin and the contact API are gone', () => {
  assert.deepEqual(req('/admin'), { status: 404 });
  assert.deepEqual(req('/admin/login'), { status: 404 });
  assert.deepEqual(req('/api/contact'), { status: 404 });
});

test('trailing slash dropped and query kept in one hop', () => {
  assert.deepEqual(
    req('/de/work/sahafood/', { search: '?utm_source=x' }),
    to('/en/work/sahafood?utm_source=x')
  );
});

test('www, retired locale and trailing slash combine into one hop', () => {
  assert.deepEqual(
    req('/de/work/sahafood/', { host: 'www.thodz.com' }),
    to('https://thodz.com/en/work/sahafood')
  );
});

test('pages that exist are served', () => {
  assert.equal(req('/en/work/sahafood'), null);
  assert.equal(req('/ar'), null);
  assert.equal(req('/fr/blog/rss.xml'), null);
});
