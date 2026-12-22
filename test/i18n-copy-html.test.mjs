// French and Arabic pages carry their own copy, not English fallbacks, and
// their search snippets fit Google's limits. Reads the built HTML, so run
// `npm run build:next` first.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import en from '../lib/i18n/dictionaries/en.js';
import { TEAM, FAQ, ENGAGEMENTS, TIMELINE, VALUES, OPEN_SOURCE } from '../lib/content.js';

const BASE = '.next/server/app';
const read = (rel) => (existsSync(join(BASE, rel)) ? readFileSync(join(BASE, rel), 'utf8') : '');
const decode = (s) =>
  s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

// Long, distinctive English sentences from the blocks written since design 5.
// None of them may reach a French or Arabic page, in the markup or the
// serialized props.
const ENGLISH = {
  home: [
    en.homePage.hero.lead,
    en.homePage.statement.text,
    en.homePage.openSource.lead,
    en.homePage.work.items['djalil-location'].line,
    en.homePage.expertise.items.security.line,
    en.homePage.team.title,
    en.homePage.contact.title,
    TEAM[1].line,
    TEAM[0].role,
    ENGAGEMENTS[0].line,
    ENGAGEMENTS[2].line,
    FAQ[2].a,
    FAQ[3].q,
    OPEN_SOURCE[0].line,
    en.nav.skip,
    en.footer.brandLine,
  ],
  about: [en.aboutPage.lead, en.aboutPage.title, VALUES[2].description, TIMELINE[1].text, TIMELINE[4].text],
  pricing: [en.pricingPage.lead, en.pricingPage.terms.items[3].text, en.pricingPage.terms.items[2].text, FAQ[4].a],
  contact: [en.contactPage.lead, en.contactPage.reply, en.contactPage.location, en.contactPage.free],
  services: [en.servicesPage.book, en.footer.place],
  work: [en.homePage.work.items['little-hafiz'].line, en.homePage.work.items.tradevirtual.line],
};

for (const loc of ['fr', 'ar']) {
  for (const [page, sentences] of Object.entries(ENGLISH)) {
    test(`${loc}/${page} carries no English copy from the design 5 blocks`, () => {
      const html = decode(read(`${loc}/${page}.html`.replace(`${loc}/home.html`, `${loc}.html`)));
      assert.ok(html.length > 0, `${loc}/${page} not built`);
      for (const s of sentences) assert.ok(!html.includes(s), `${loc}/${page}: "${s}"`);
    });
  }
}

// Every indexable French and Arabic page except blog posts (whose snippets
// come from each post's front matter): title within 60 characters with the
// brand suffix, description 150 to 160 characters.
function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
  });
}

test('every fr/ar title is at most 60 characters and every description 150 to 160', () => {
  let checked = 0;
  for (const file of walk(BASE)) {
    const rel = relative(BASE, file).split(sep).join('/');
    if (!/^(fr|ar)(\.html|\/)/.test(rel) || rel.includes('/blog/')) continue;
    const html = readFileSync(file, 'utf8');
    if (!html.includes('rel="canonical"') || !/<h1[\s>]/.test(html)) continue;
    const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
    const desc = decode(html.match(/name="description" content="([^"]*)"/)?.[1] ?? '');
    assert.ok([...title].length <= 60, `${rel}: title ${[...title].length} — ${title}`);
    const n = [...desc].length;
    assert.ok(n >= 150 && n <= 160, `${rel}: description ${n} — ${desc}`);
    checked++;
  }
  assert.ok(checked >= 60, `only ${checked} pages checked`);
});

test('fr and ar home titles carry their target search terms', () => {
  assert.match(decode(read('fr.html')).match(/<title>([^<]*)<\/title>/)[1], /développement logiciel sur mesure/);
  assert.match(decode(read('ar.html')).match(/<title>([^<]*)<\/title>/)[1], /شركة برمجة/);
  assert.match(decode(read('fr.html')), /<h1[^>]*>[^<]*développement logiciel sur mesure/i);
  assert.match(decode(read('ar.html')), /<h1[^>]*>[^<]*شركة برمجة/);
});

test('the discovery email subject is in each page’s language', () => {
  assert.ok(read('en/contact.html').includes('mailto:support@thodz.com?subject=Discovery%20call'));
  assert.ok(read('fr/contact.html').includes(`mailto:support@thodz.com?subject=${encodeURIComponent('Appel découverte')}`));
  assert.ok(read('ar/contact.html').includes(`mailto:support@thodz.com?subject=${encodeURIComponent('مكالمة تعريفية')}`));
  for (const loc of ['fr', 'ar']) assert.ok(!read(`${loc}.html`).includes('subject=Discovery%20call'), loc);
});

test('case study short names appear in the fr and ar deck', () => {
  assert.ok(decode(read('fr/work.html')).includes('>Tableau de bord logistique<'));
  assert.ok(decode(read('ar/work.html')).includes('>لوحة اللوجستيات<'));
  assert.ok(decode(read('fr.html')).includes('>SADJIA CERAM<'));
});

test('the French price reads 200 $', () => {
  assert.ok(read('fr/pricing.html').includes('200 $'));
});
