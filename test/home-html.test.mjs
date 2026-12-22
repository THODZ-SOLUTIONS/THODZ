// Reads the home page as the server built it (no JavaScript has run), so what
// passes here is what a visitor with scripts off, or a crawler, gets.
// Run `npm run build:next` first.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { TEAM, OPEN_SOURCE, FAQ } from '../lib/content.js';
import { DECK_ORDER } from '../lib/showcase.js';

const FILE = '.next/server/app/en.html';
const html = existsSync(FILE) ? readFileSync(FILE, 'utf8') : '';
const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"');
const plain = decode(text).replace(/\s+/g, ' ');

test('the built home page exists (run npm run build:next first)', () => {
  assert.ok(html.length > 0, `${FILE} missing`);
});

test('title and h1', () => {
  assert.match(html, /<title>Custom software development company \| THODZ SOLUTIONS<\/title>/);
  assert.match(html, /<h1[^>]*>Custom software your business runs on<\/h1>/);
});

test('every team member, package and FAQ answer is in the HTML', () => {
  for (const p of TEAM) assert.ok(plain.includes(p.name), p.name);
  for (const p of OPEN_SOURCE) assert.ok(plain.includes(p.name), p.name);
  assert.equal(FAQ.length, 5);
  for (const f of FAQ) {
    assert.ok(plain.includes(f.q), f.q);
    assert.ok(plain.includes(f.a), f.a);
  }
});

test('structured data: one FAQPage, plus the organisation and the website', () => {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const types = blocks.map((b) => b['@type']);
  assert.equal(types.filter((t) => t === 'FAQPage').length, 1);
  assert.ok(types.includes('ProfessionalService'));
  assert.ok(types.includes('WebSite'));
  // The organisation is one entity across locales: no per-page language.
  assert.equal(blocks.find((b) => b['@type'] === 'ProfessionalService').inLanguage, undefined);
});

test('no boonka, no form, one main', () => {
  assert.ok(!/boonka/i.test(html));
  assert.ok(!/<form/i.test(html));
  assert.equal((html.match(/<main[\s>]/g) || []).length, 1);
});

test('the seven expertise tabs link to their service pages', () => {
  for (const slug of ['web-development', 'desktop-software', 'mobile-app-development', 'devops', 'cybersecurity', 'ai-ml', 'ui-ux-design']) {
    assert.ok(html.includes(`href="/en/services/${slug}"`), slug);
  }
});

test('the work deck follows thodz.com order and links to each case study', () => {
  assert.deepEqual(DECK_ORDER, ['sadjia-ceram', 'logistics-dashboard', 'ability-beyond-disability', 'little-hafiz', 'sahafood', 'tradevirtual']);
  let at = -1;
  for (const slug of DECK_ORDER) {
    const i = html.indexOf(`href="/en/work/${slug}"`);
    assert.ok(i > at, `${slug} in order`);
    at = i;
  }
  assert.match(plain, /All case studies/);
  assert.match(plain, /Read the SADJIA CERAM case study/);
  assert.ok(html.includes('href="https://github.com/tellihatem/THODZ_Social_Media"'));
});

test('hero, contact and engagement facts', () => {
  assert.ok(html.includes('href="mailto:support@thodz.com?subject=Discovery%20call"'));
  assert.ok(html.includes('href="#work"'));
  assert.match(plain, /Projects from \$200/);
  assert.match(plain, /Tell us what you need built/);
  assert.ok(html.includes('href="https://pub.dev/publishers/thodz.com/packages"'));
  assert.ok(html.includes('href="https://pub.dev/packages/ui_memory"'));
});

test('no JavaScript needed: nothing is hidden in the server HTML', () => {
  // Panels, answers and people are all in the markup without a hidden attribute on them.
  assert.ok(!/data-panel-id="[a-z]+"[^>]*\bhidden\b/.test(html));
  assert.ok(!/class="[^"]*\bqa__a\b[^"]*"[^>]*\bhidden\b/.test(html));
});

test('pub points carry their snapshot date, in each language', () => {
  const want = { en: 'pub points, December 2026', fr: 'pub points, décembre 2026', ar: 'نقاط pub، ديسمبر 2026' };
  for (const [l, s] of Object.entries(want)) {
    const f = `.next/server/app/${l}.html`;
    const h = existsSync(f) ? readFileSync(f, 'utf8') : '';
    assert.ok(h.includes(s), `${l}: ${s}`);
  }
});
