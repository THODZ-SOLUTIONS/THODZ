// Reads the services pages as the server built them. Run `npm run build:next`
// first.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { SERVICE_PAGES } from '../lib/services.js';
import { CASE_STUDIES } from '../lib/content.js';
import frContent from '../lib/i18n/content/fr.js';
import arContent from '../lib/i18n/content/ar.js';

const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : '');
const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"');
const blocks = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const visible = new Set(CASE_STUDIES.map((c) => c.slug));

const overview = read('.next/server/app/en/services.html');

test('the built services overview exists (run npm run build:next first)', () => {
  assert.ok(overview.length > 0);
});

test('the overview links all nine services, one main, no boonka', () => {
  assert.equal(SERVICE_PAGES.length, 9);
  for (const s of SERVICE_PAGES) assert.ok(overview.includes(`href="/en/services/${s.slug}"`), s.slug);
  assert.match(overview, /<h1[^>]*>/);
  assert.equal((overview.match(/<main[\s>]/g) || []).length, 1);
  assert.ok(!/boonka/i.test(overview));
  const types = blocks(overview).map((b) => b['@type']);
  assert.ok(types.includes('BreadcrumbList'));
});

for (const s of SERVICE_PAGES) {
  test(`/en/services/${s.slug}`, () => {
    const html = read(`.next/server/app/en/services/${s.slug}.html`);
    assert.ok(html.length > 0, 'not built');
    assert.ok(decode(html).includes(`<title>${s.metaTitle} | THODZ</title>`), 'title');
    assert.ok(decode(html).includes(`<h1`) && decode(html).includes(`>${s.title}</h1>`), 'h1');
    const types = blocks(html).map((b) => b['@type']);
    assert.ok(types.includes('Service'), 'Service schema');
    assert.ok(types.includes('BreadcrumbList'), 'breadcrumb');
    for (const slug of s.proof.filter((p) => visible.has(p))) {
      assert.ok(html.includes(`href="/en/work/${slug}"`), `proof ${slug}`);
    }
    assert.ok(html.includes('mailto:support@thodz.com'), 'email contact');
    assert.match(html, /Book a discovery call/);
    const text = decode(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
    for (const part of [s.problem, s.approach, s.delivery, ...s.outcomes]) assert.ok(text.includes(part.slice(0, 60)), part.slice(0, 30));
    assert.equal((html.match(/<main[\s>]/g) || []).length, 1);
    assert.ok(!/boonka/i.test(html));
  });
}

test('Arabic service page: rtl, Arabic title, Arabic prose', () => {
  const html = read('.next/server/app/ar/services/web-development.html');
  assert.ok(html.length > 0, 'not built');
  assert.match(html, /<html[^>]*dir="rtl"/);
  const t = arContent.servicePages['web-development'];
  assert.ok(decode(html).includes(`<title>${t.metaTitle}`), 'Arabic metaTitle in title');
  assert.ok(decode(html).includes(t.title));
  assert.equal((html.match(/<main[\s>]/g) || []).length, 1);
});

for (const [loc, overlay] of [['fr', frContent], ['ar', arContent]]) {
  test(`${loc} service pages carry the overlay prose`, () => {
    for (const s of SERVICE_PAGES) {
      const t = overlay.servicePages[s.slug];
      const html = read(`.next/server/app/${loc}/services/${s.slug}.html`);
      assert.ok(html.length > 0, `${loc}/${s.slug} not built`);
      const text = decode(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
      for (const part of [t.problem, t.approach, t.delivery, t.outcomes[0]]) {
        assert.ok(text.includes(part.slice(0, 60)), `${loc}/${s.slug}: ${part.slice(0, 30)}`);
      }
    }
  });
}

test('French service page uses French copy', () => {
  const html = read('.next/server/app/fr/services/web-development.html');
  const t = frContent.servicePages['web-development'];
  assert.ok(decode(html).includes(`<title>${t.metaTitle}`));
});
