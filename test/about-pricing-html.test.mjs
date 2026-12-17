// Reads the About and Pricing pages as the server built them. Run
// `npm run build:next` first.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { TEAM, ENGAGEMENTS, TIMELINE, FAQ, VALUES } from '../lib/content.js';

const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : '');
const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"');
const blocks = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const textOf = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
const mains = (html) => (html.match(/<main[\s>]/g) || []).length;
const page = (loc, name) => read(`.next/server/app/${loc}/${name}.html`);
const about = page('en', 'about');
const pricing = page('en', 'pricing');
const PRICING_FAQ = ['cost', 'ownership', 'after-launch'].map((id) => FAQ.find((f) => f.id === id));

test('the built pages exist (run npm run build:next first)', () => {
  assert.ok(about.length > 0, 'about');
  assert.ok(pricing.length > 0, 'pricing');
});

test('about: all seven people with role and LinkedIn; alt only where a photo is set', () => {
  assert.equal(TEAM.length, 7);
  const text = textOf(about);
  for (const p of TEAM) {
    assert.ok(text.includes(p.name), p.name);
    assert.ok(text.includes(p.role), `${p.name} role`);
    assert.ok(about.includes(`href="${p.linkedin}"`), `${p.name} LinkedIn`);
    if (p.photo) assert.ok(about.includes(`alt="${p.name}"`), `${p.name} alt`);
  }
  assert.ok(text.includes('Photo to come'));
  const imgs = [...about.matchAll(/<img[^>]*>/g)].map((m) => m[0]).filter((t) => /team\//.test(t));
  assert.equal(imgs.length, TEAM.filter((p) => p.photo).length, 'img only for people with a photo');
  for (const p of TEAM.filter((p) => !p.photo)) assert.ok(!imgs.some((t) => t.includes(`alt="${p.name}"`)), `${p.name} has no img`);
});

test('about: one h1, the studio statement, three values, the process as a numbered list', () => {
  assert.equal((about.match(/<h1[\s>]/g) || []).length, 1);
  assert.match(textOf(about), /full-stack engineering studio in Algiers/);
  assert.match(textOf(about), /remotely with clients worldwide/);
  assert.equal(VALUES.length, 3);
  for (const v of VALUES) assert.ok(textOf(about).includes(v.title), v.title);
  assert.equal(TIMELINE.length, 5);
  const ol = about.match(/<ol class="steps[^"]*"[\s\S]*?<\/ol>/);
  assert.ok(ol, 'steps <ol>');
  assert.equal((ol[0].match(/<li[\s>]/g) || []).length, 5);
  for (const s of TIMELINE) assert.ok(textOf(ol[0]).includes(s.title), s.title);
  assert.ok(about.includes('mailto:support@thodz.com'));
});

test('the process states only the knowledge bank facts, in order', () => {
  const all = TIMELINE.map((s) => `${s.title} ${s.text}`).join(' ');
  assert.match(TIMELINE[0].title, /discovery call/i);
  assert.match(TIMELINE[1].title, /scope/i);
  assert.match(TIMELINE[2].text, /sprint/i);
  assert.match(TIMELINE[3].title, /launch/i);
  assert.match(TIMELINE[4].text, /first month/i);
  assert.match(TIMELINE[4].text, /50%/);
  assert.ok(!/fixed price|bug fix|included/i.test(all));
});

test('about: breadcrumb Home to About, one main, no BOONKA', () => {
  const crumbs = blocks(about).find((b) => b['@type'] === 'BreadcrumbList');
  assert.equal(crumbs.inLanguage, undefined);
  assert.deepEqual(crumbs.itemListElement.map((e) => e.name), ['Home', 'About']);
  assert.equal(mains(about), 1);
  assert.ok(!/boonka/i.test(about));
});

test('pricing: $200, four engagements, support terms, payment, ownership, NDA', () => {
  const text = textOf(pricing);
  assert.equal(ENGAGEMENTS.length, 4);
  for (const e of ENGAGEMENTS) assert.ok(text.includes(e.name), e.name);
  assert.ok(text.includes('$200'));
  const prices = text.match(/[$€£]\s?\d+(?:[.,]\d+)*/g) || [];
  assert.ok(prices.length > 0 && prices.every((p) => p.replace(/\s/g, '') === '$200'), `prices: ${prices}`);
  assert.match(text, /first month of support is free/i);
  assert.match(text, /50% off/i);
  assert.match(text, /within an hour/i);
  assert.match(text, /under 24 hours|within 24 hours/i);
  for (const w of ['Visa', 'Mastercard', 'PayPal', 'bank transfer']) assert.ok(text.includes(w), w);
  assert.match(text, /hosting, domains and accounts/i);
  assert.match(text, /NDA/);
  assert.ok(pricing.includes('mailto:support@thodz.com'));
  assert.equal((pricing.match(/<h1[\s>]/g) || []).length, 1);
});

test('pricing: the FAQPage schema equals the visible questions', () => {
  const faq = blocks(pricing).filter((b) => b['@type'] === 'FAQPage');
  assert.equal(faq.length, 1);
  const names = faq[0].mainEntity.map((q) => q.name);
  assert.deepEqual(names, PRICING_FAQ.map((f) => f.q));
  const text = textOf(pricing);
  for (const f of PRICING_FAQ) {
    assert.ok(text.includes(f.q), f.q);
    assert.ok(text.includes(f.a), f.a);
  }
  const crumbs = blocks(pricing).find((b) => b['@type'] === 'BreadcrumbList');
  assert.deepEqual(crumbs.itemListElement.map((e) => e.name), ['Home', 'Pricing']);
  assert.equal(mains(pricing), 1);
  assert.ok(!/boonka/i.test(pricing));
});

for (const loc of ['fr', 'ar']) {
  for (const name of ['about', 'pricing']) {
    test(`${loc}/${name} renders with the right lang and dir, and prints no other price`, () => {
      const html = page(loc, name);
      assert.ok(html.length > 0, 'built');
      assert.match(html, new RegExp(`<html[^>]*lang="${loc}"`));
      assert.match(html, new RegExp(`<html[^>]*dir="${loc === 'ar' ? 'rtl' : 'ltr'}"`));
      assert.ok(!/€|£/.test(html.replace(/<script[\s\S]*?<\/script>/g, '')), 'no euro or pound');
      const prices = textOf(html).match(/\$\s?\d+(?:[.,]\d+)*/g) || [];
      assert.ok(prices.every((p) => p.replace(/\s/g, '') === '$200'), `prices: ${prices}`);
      assert.equal(mains(html), 1);
      assert.ok(!/boonka/i.test(html));
    });
  }
}
