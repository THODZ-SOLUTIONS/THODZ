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

test('language prefixes match exactly, not by prefix', () => {
  assert.deepEqual(req('/denim'), temp('/en/denim'));
  assert.deepEqual(req('/en-gb/x'), temp('/en/en-gb/x'));
  assert.deepEqual(req('/deutsch'), temp('/en/deutsch'));
});

test('mis-cased locale prefixes are fixed in one hop', () => {
  assert.deepEqual(req('/DE/work/x'), to('/en/work/x'));
  assert.deepEqual(req('/EN/work/x'), to('/en/work/x'));
  assert.deepEqual(req('/Fr/about'), to('/fr/about'));
});

test('Accept-Language honours weights and exact language codes', () => {
  assert.deepEqual(req('/work', { acceptLanguage: 'en;q=0.1, fr;q=0.9' }), temp('/fr/work'));
  assert.deepEqual(req('/work', { acceptLanguage: 'fr;q=0, ar' }), temp('/ar/work'));
  assert.deepEqual(req('/work', { acceptLanguage: 'fr-CA,en;q=0.5' }), temp('/fr/work'));
  assert.deepEqual(req('/work', { acceptLanguage: 'arn, fil, frr' }), temp('/en/work'));
  assert.deepEqual(req('/work', { acceptLanguage: 'AR-DZ' }), temp('/ar/work'));
  assert.deepEqual(req('/work', { acceptLanguage: 'fr;q=0' }), temp('/en/work'));
});

test('cookie beats the header; an unsupported cookie falls back to it', () => {
  assert.deepEqual(req('/work', { cookieLocale: 'ar', acceptLanguage: 'fr' }), temp('/ar/work'));
  assert.deepEqual(req('/work', { cookieLocale: 'de', acceptLanguage: 'fr' }), temp('/fr/work'));
});

test('retired path and case study keep the query and drop the slash', () => {
  assert.deepEqual(
    req('/fr/hire-full-stack-developers/', { search: '?utm_source=x' }),
    to('/fr?utm_source=x')
  );
  assert.deepEqual(req('/ar/work/boonka/', { search: '?a=1' }), to('/ar/work?a=1'));
  assert.deepEqual(req('/de/nearshore-development-algeria'), to('/en'));
});

test('the apex on a non-standard port goes to the canonical host', () => {
  assert.deepEqual(req('/fr/about', { host: 'thodz.com:2083' }), to('https://thodz.com/fr/about'));
  assert.equal(req('/en', { host: 'localhost:3000' }), null);
});

test('generated files: served on the apex, redirected on www', () => {
  assert.equal(req('/robots.txt'), null);
  assert.equal(req('/sitemap.xml'), null);
  assert.deepEqual(req('/robots.txt', { host: 'www.thodz.com' }), to('https://thodz.com/robots.txt'));
  assert.deepEqual(req('/sitemap.xml', { host: 'www.thodz.com' }), to('https://thodz.com/sitemap.xml'));
});

test('trailing-slash admin and contact API are 404, not redirected', () => {
  assert.deepEqual(req('/admin/'), { status: 404 });
  assert.deepEqual(req('/api/contact/'), { status: 404 });
});

test('/llms.txt is served as a file: no locale prefix, www goes to the apex', () => {
  assert.equal(req('/llms.txt'), null);
  assert.deepEqual(req('/llms.txt', { host: 'www.thodz.com' }), to('https://thodz.com/llms.txt'));
});
