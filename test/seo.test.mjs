import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMetadata } from '../lib/seo.js';
import {
  organizationSchema,
  websiteSchema,
  serviceSchema,
  caseStudySchema,
  blogPostingSchema,
  faqSchema,
  breadcrumbSchema,
} from '../lib/schema.js';
import sitemap from '../app/sitemap.js';
import robots from '../app/robots.js';
import { SERVICE_PAGES } from '../lib/services.js';
import { CASE_STUDIES } from '../lib/content.js';

test('buildMetadata: canonical is the page own locale, languages are en/fr/ar + x-default', () => {
  const m = buildMetadata({ path: '/work', locale: 'fr', title: 'Work', description: 'd' });
  assert.equal(m.alternates.canonical, 'https://thodz.com/fr/work');
  assert.deepEqual(Object.keys(m.alternates.languages).sort(), ['ar', 'en', 'fr', 'x-default']);
  assert.equal(m.alternates.languages['x-default'], 'https://thodz.com/en/work');
});

test('buildMetadata: brand suffix, and absolute for the home page', () => {
  assert.equal(buildMetadata({ title: 'Work', path: '/work', locale: 'ar' }).title, 'Work | THODZ');
  const home = buildMetadata({
    title: 'Custom software development company | THODZ SOLUTIONS',
    locale: 'en',
    absolute: true,
  });
  assert.equal(home.title, 'Custom software development company | THODZ SOLUTIONS');
});

test('buildMetadata: a page in two locales lists two + x-default', () => {
  const m = buildMetadata({ path: '/blog/x', locale: 'en', title: 'X', locales: ['en', 'fr'] });
  assert.deepEqual(Object.keys(m.alternates.languages).sort(), ['en', 'fr', 'x-default']);
  assert.deepEqual(m.openGraph.alternateLocale, ['fr_FR']);
});

test('organizationSchema', () => {
  const o = organizationSchema('en');
  assert.equal(o['@type'], 'ProfessionalService');
  assert.equal(o['@id'], 'https://thodz.com/#organization');
  assert.equal(o.founder.length, 2);
  assert.equal(o.employee.length, 5);
  assert.equal(o.sameAs.length, 16);
  assert.equal(o.priceRange, 'From $200');
  assert.equal(o.foundingDate, '2022');
  assert.equal(o.telephone, '+213783853544');
  assert.equal(o.address.addressCountry, 'DZ');
  assert.equal(o.founder[0]['@type'], 'Person');
  assert.ok(o.logo.startsWith('https://thodz.com/assets/'));
  assert.doesNotMatch(JSON.stringify(o), /boonka/i);
});

test('websiteSchema, faqSchema, breadcrumbSchema', () => {
  assert.equal(websiteSchema()['@id'], 'https://thodz.com/#website');
  assert.equal(faqSchema([{ q: 'A?', a: 'B.' }]).mainEntity[0].acceptedAnswer.text, 'B.');
  const b = breadcrumbSchema('fr', 'Accueil', [{ name: 'Work', path: '/work' }]);
  assert.equal(b.itemListElement[0].item, 'https://thodz.com/fr');
  assert.equal(b.itemListElement[1].item, undefined);
});

test('service, case study and blog schemas carry no boonka and point at the org', () => {
  const s = serviceSchema(SERVICE_PAGES[0], 'fr');
  assert.equal(s['@type'], 'Service');
  assert.equal(s.url, `https://thodz.com/fr/services/${SERVICE_PAGES[0].slug}`);
  assert.equal(s.provider['@id'], 'https://thodz.com/#organization');
  const c = caseStudySchema(CASE_STUDIES[0], 'en');
  assert.equal(c.url, `https://thodz.com/en/work/${CASE_STUDIES[0].slug}`);
  const p = blogPostingSchema(
    { slug: 'x', title: 'T', description: 'D', date: '2026-01-01T00:00:00.000Z', updated: null, author: 'A', authorUrl: null },
    'en'
  );
  assert.equal(p['@type'], 'BlogPosting');
  assert.equal(p.dateModified, '2026-01-01T00:00:00.000Z');
  for (const j of [s, c, p]) assert.doesNotMatch(JSON.stringify(j), /boonka/i);
});

test('sitemap: three locales, hreflang, no dead URLs, no priority', () => {
  const entries = sitemap();
  const urls = entries.map((e) => e.url);
  assert.ok(urls.includes('https://thodz.com/fr/services/web-development'));
  assert.ok(urls.includes('https://thodz.com/en'));
  assert.ok(urls.includes('https://thodz.com/ar/work'));
  assert.equal(new Set(urls).size, urls.length);
  const all = urls.join('\n');
  for (const l of ['de', 'es', 'nl', 'ja', 'pt']) assert.ok(!all.includes(`/${l}/`), l);
  assert.doesNotMatch(all, /hire-full-stack-developers|nearshore-development-algeria|boonka/i);
  for (const e of entries) {
    assert.equal(e.priority, undefined);
    assert.equal(e.changeFrequency, undefined);
    assert.ok(e.alternates.languages['x-default'].startsWith('https://thodz.com/en'));
  }
  const withMod = entries.filter((e) => e.lastModified);
  assert.ok(withMod.length > 0);
  for (const e of withMod) assert.match(e.url, /\/blog/);
  // every service and case study appears in all three locales
  for (const l of ['en', 'fr', 'ar']) {
    assert.ok(urls.includes(`https://thodz.com/${l}/work/${CASE_STUDIES[0].slug}`));
    assert.ok(urls.includes(`https://thodz.com/${l}/pricing`));
  }
});

test('robots', () => {
  const r = robots();
  assert.equal(r.sitemap, 'https://thodz.com/sitemap.xml');
  assert.equal(r.host, 'thodz.com');
  assert.equal(r.rules.allow, '/');
  assert.equal(r.rules.disallow, undefined);
});
