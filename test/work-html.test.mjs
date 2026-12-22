// Reads the work index and case study pages as the server built them. Run
// `npm run build:next` first.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { CASE_STUDIES } from '../lib/content.js';
import { DECK_ORDER } from '../lib/showcase.js';
import frContent from '../lib/i18n/content/fr.js';
import arContent from '../lib/i18n/content/ar.js';

const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : '');
const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"');
const blocks = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const textOf = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
const mains = (html) => (html.match(/<main[\s>]/g) || []).length;
const study = (slug) => `.next/server/app/en/work/${slug}.html`;
const index = read('.next/server/app/en/work.html');
const GITHUB = 'https://github.com/tellihatem/THODZ_Social_Media';

test('the built work index exists (run npm run build:next first)', () => {
  assert.ok(index.length > 0);
});

test('21 visible case studies', () => assert.equal(CASE_STUDIES.length, 21));

for (const loc of ['en', 'fr', 'ar']) {
  test(`${loc}: 21 case study pages are built`, () => {
    for (const c of CASE_STUDIES) {
      assert.ok(existsSync(`.next/server/app/${loc}/work/${c.slug}.html`), `${loc}/${c.slug}`);
    }
  });
}

test('the index: deck in DECK_ORDER, then the rest, THODZ Social to GitHub', () => {
  const at = (slug) => index.indexOf(`href="/en/work/${slug}"`);
  let last = -1;
  for (const slug of DECK_ORDER) {
    assert.ok(at(slug) > last, `deck order ${slug}`);
    last = at(slug);
  }
  const rest = CASE_STUDIES.filter((c) => !DECK_ORDER.includes(c.slug));
  assert.equal(rest.length, 15);
  for (const c of rest) assert.ok(at(c.slug) > last, `listed ${c.slug}`);
  assert.ok(index.includes(`href="${GITHUB}"`), 'THODZ Social');
  assert.match(index, /<h1[^>]*>/);
  assert.equal(mains(index), 1);
  assert.ok(!/boonka/i.test(index));
  const types = blocks(index).map((b) => b['@type']);
  assert.ok(types.includes('BreadcrumbList'));
  assert.ok(index.includes('mailto:support@thodz.com'));
});

const mainOf = (html) => html.slice(html.indexOf('<main'), html.indexOf('</main>'));

test('a case study with no images has no figure and no empty img', () => {
  const bare = CASE_STUDIES.filter((c) => !c.images?.length).map((c) => c.slug);
  assert.ok(bare.includes('smart-hunter'));
  for (const slug of bare) {
    const html = read(study(slug));
    assert.ok(html.length > 0, `${slug} not built`);
    const body = mainOf(html);
    assert.ok(!/<figure/.test(body), `${slug} figure`);
    assert.ok(!/<img/.test(body), `${slug} img`);
    assert.ok(!/cs-gallery/.test(body), `${slug} gallery`);
    assert.equal(mains(html), 1);
  }
});

test('a case study with images: figures with alt and caption, schema, next link', () => {
  const html = read(study('sadjia-ceram'));
  const c = CASE_STUDIES.find((x) => x.slug === 'sadjia-ceram');
  assert.equal((html.match(/<figure/g) || []).length, c.images.length);
  assert.ok(!/<img[^>]*alt=""/.test(html), 'empty alt');
  for (const img of c.images) assert.ok(decode(html).includes(`alt="${img.alt}"`), img.src);
  const types = blocks(html).map((b) => b['@type']);
  assert.ok(types.includes('CreativeWork'), 'CreativeWork');
  assert.ok(types.includes('BreadcrumbList'), 'breadcrumb');
  const next = CASE_STUDIES[(CASE_STUDIES.indexOf(c) + 1) % CASE_STUDIES.length];
  assert.ok(html.includes(`href="/en/work/${next.slug}"`), 'next');
  assert.ok(decode(html).includes(`og:image" content="https://thodz.com${c.images[0].src}"`) || html.includes(c.images[0].src), 'share image');
});

test('the last case study wraps to the first', () => {
  const last = CASE_STUDIES[CASE_STUDIES.length - 1];
  const html = read(study(last.slug));
  assert.ok(html.includes(`href="/en/work/${CASE_STUDIES[0].slug}"`));
});

test('every English case study: h1, sector and platform apart, prose, stack ltr, one main, no boonka', () => {
  for (const c of CASE_STUDIES) {
    const html = read(study(c.slug));
    assert.ok(html.length > 0, c.slug);
    assert.ok(decode(html).includes(`>${c.title}</h1>`), `${c.slug} h1`);
    assert.ok(!decode(html).includes(c.tag), `${c.slug} tag not joined`);
    const meta = html.match(/<p class="wk-meta">([\s\S]*?)<\/p>/)?.[1] || '';
    assert.equal((meta.match(/<span>/g) || []).length, 2, `${c.slug} sector and platform spans`);
    assert.ok(!meta.includes('\u00b7'), `${c.slug} middot in meta`);
    assert.match(html, /<ul[^>]*dir="ltr"/);
    const text = textOf(html);
    for (const part of [c.challenge, c.approach, c.result].filter(Boolean)) assert.ok(text.includes(part.slice(0, 60)), `${c.slug}: ${part.slice(0, 30)}`);
    assert.equal(mains(html), 1);
    assert.ok(!/boonka/i.test(html));
  }
});

test('no block of prose ends at a dotted name', () => {
  for (const loc of ['en', 'fr', 'ar']) {
    const html = read(`.next/server/app/${loc}/work/dentidz-dental-booking.html`);
    assert.ok(!/Next\.<\/p>/.test(html), loc);
    assert.ok(!/<p>js /.test(html), loc);
  }
});

test('retired and unknown slugs are not built', () => {
  for (const slug of ['BOONKA', 'boonka', 'giftili', 'does-not-exist']) {
    for (const loc of ['en', 'fr', 'ar']) assert.ok(!existsSync(`.next/server/app/${loc}/work/${slug}.html`), `${loc}/${slug}`);
  }
});

test('Arabic case study: rtl, Arabic title', () => {
  const html = read('.next/server/app/ar/work/sadjia-ceram.html');
  assert.match(html, /<html[^>]*dir="rtl"/);
  assert.ok(decode(html).includes(arContent.caseStudies['sadjia-ceram'].title));
});

for (const [loc, overlay] of [['fr', frContent], ['ar', arContent]]) {
  test(`${loc} case studies carry the overlay prose`, () => {
    for (const c of CASE_STUDIES) {
      const t = overlay.caseStudies[c.slug];
      const html = read(`.next/server/app/${loc}/work/${c.slug}.html`);
      assert.ok(html.length > 0, `${loc}/${c.slug} not built`);
      const text = textOf(html);
      for (const part of [t.challenge, t.approach, t.result, t.summary].filter(Boolean)) {
        assert.ok(text.includes(part.slice(0, 60)), `${loc}/${c.slug}: ${part.slice(0, 30)}`);
      }
      assert.equal(mains(html), 1);
    }
  });
  test(`${loc} work index has no English deck copy`, () => {
    const html = read(`.next/server/app/${loc}/work.html`);
    assert.ok(html.length > 0);
    assert.ok(!html.includes('A tile showroom in Oran'));
    assert.ok(html.includes(`href="${GITHUB}"`));
    assert.equal(mains(html), 1);
  });
}
