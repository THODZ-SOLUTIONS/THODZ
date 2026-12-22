// Reads Contact, Privacy, Terms and the 404 as the server built them, and
// asks a running `next start` for the 404 status. Run `npm run build:next` first.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import en from '../lib/i18n/dictionaries/en.js';
import fr from '../lib/i18n/dictionaries/fr.js';
import ar from '../lib/i18n/dictionaries/ar.js';

const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : '');
const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const textOf = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
const page = (loc, name) => read(`.next/server/app/${loc}/${name}.html`);
const dicts = { en, fr, ar };

const contact = page('en', 'contact');

test('the built pages exist (run npm run build:next first)', () => {
  for (const l of ['en', 'fr', 'ar']) for (const n of ['contact', 'privacy', 'terms']) assert.ok(page(l, n).length > 0, `${l}/${n}`);
});

test('contact: email, phone, WhatsApp, location, reply time, free first call, one h1', () => {
  assert.ok(contact.includes('href="mailto:support@thodz.com?subject=Discovery%20call"'));
  assert.ok(contact.includes('href="tel:+213783853544"'));
  assert.ok(contact.includes('+213 783 85 35 44'));
  assert.match(contact, /<a[^>]*href="tel:\+213783853544"[^>]*dir="ltr"|<a[^>]*dir="ltr"[^>]*href="tel:\+213783853544"/);
  assert.ok(contact.includes('href="https://wa.me/213783853544"'));
  const text = textOf(contact);
  assert.match(text, /Algiers, Algeria \(UTC\+1\), working remotely/);
  assert.match(text, /within an hour in working hours/i);
  assert.match(text, /always within 24 hours/i);
  assert.match(text, /first call is free/i);
  assert.equal((contact.match(/<h1[\s>]/g) || []).length, 1);
  assert.match(contact, /"@type":"BreadcrumbList"/);
});

test('the footer is complete in the HTML and carries the hooks the reveal animates', () => {
  assert.match(contact, /<footer class="footer" data-footer/);
  assert.match(contact, /data-footer-inner/);
  assert.ok(contact.includes('href="/en/privacy"') && contact.includes('href="/en/terms"'));
  assert.ok(!/<footer[^>]*style=/.test(contact), 'no inline transform before JS');
});

test('no form, input or textarea anywhere in the built site', () => {
  const found = [];
  const walk = (dir) => {
    for (const f of readdirSync(dir)) {
      const p = join(dir, f);
      if (statSync(p).isDirectory()) walk(p);
      // _global-error.html is Next's own last-resort error screen, not a page of the site.
      else if (f.endsWith('.html') && f !== '_global-error.html' && /<(input|textarea|form)[\s>]/i.test(readFileSync(p, 'utf8'))) found.push(p);
    }
  };
  walk('.next/server/app');
  assert.deepEqual(found, []);
  assert.ok(!/<(input|textarea|form)[\s>]/i.test(contact));
});

for (const loc of ['en', 'fr', 'ar']) {
  test(`${loc}: contact, privacy and terms carry lang and dir`, () => {
    for (const n of ['contact', 'privacy', 'terms']) {
      const html = page(loc, n);
      assert.match(html, new RegExp(`<html[^>]*lang="${loc}"`), `${loc}/${n} lang`);
      assert.match(html, new RegExp(`<html[^>]*dir="${loc === 'ar' ? 'rtl' : 'ltr'}"`), `${loc}/${n} dir`);
      assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${loc}/${n} h1`);
    }
  });

  for (const n of ['privacy', 'terms']) {
    test(`${loc}: ${n} renders the dictionary prose, with the email as a link`, () => {
      const t = dicts[loc][n];
      const html = page(loc, n);
      const text = textOf(html);
      assert.ok(text.includes(t.title), 'title');
      assert.ok(text.includes(t.updated), 'updated');
      assert.ok(text.includes(t.intro), 'intro');
      for (const s of t.sections) {
        assert.ok(text.includes(s.h), s.h);
        for (const p of s.ps || []) if (!p.includes('{email}')) assert.ok(text.includes(p), p.slice(0, 40));
        for (const i of s.items || []) assert.ok(text.includes(i.text), i.text.slice(0, 40));
      }
      assert.ok(html.includes('href="mailto:support@thodz.com"'));
      assert.match(html, /"@type":"BreadcrumbList"/);
    });
  }
}

test('privacy and terms no longer describe a contact form, database or email service', () => {
  for (const loc of ['en', 'fr', 'ar']) {
    for (const n of ['privacy', 'terms']) {
      const text = textOf(page(loc, n));
      assert.ok(!/Supabase|Resend|admin|dashboard|contact form|formulaire|نموذج/i.test(text), `${loc}/${n}`);
    }
  }
});

test('the old form strings are gone from every dictionary', () => {
  for (const [loc, d] of Object.entries(dicts)) {
    assert.equal(d.form, undefined, `${loc}.form`);
    for (const k of ['divider', 'nextSteps', 'bookingDetail', 'whatsappPrefill']) assert.equal(d.contact[k], undefined, `${loc}.contact.${k}`);
  }
});

// --- the 404, against a running server --------------------------------------

const PORT = 3199;
const base = `http://127.0.0.1:${PORT}`;
let server;

before(async () => {
  if (!existsSync('.next/BUILD_ID')) return;
  server = spawn('node_modules/.bin/next', ['start', '-p', String(PORT), '-H', '127.0.0.1'], { stdio: 'ignore' });
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(`${base}/en/contact`);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
});
after(() => server?.kill());

test('an unknown path under a locale answers 404 with the 404 page', async () => {
  for (const loc of ['en', 'fr', 'ar']) {
    const res = await fetch(`${base}/${loc}/no-such-page`);
    assert.equal(res.status, 404, `${loc} status`);
    const html = await res.text();
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${loc} h1`);
    assert.ok(html.includes(`href="/${loc}"`), `${loc} home link`);
    assert.ok(html.includes(`href="/${loc}/work"`), `${loc} work link`);
    assert.match(html, /<nav[\s>]/);
    assert.match(html, /<footer[\s>]/);
    assert.match(html, new RegExp(`<html[^>]*lang="${loc}"`));
    // Language links go to each language's home, not to the same missing path.
    assert.ok(!html.includes('/no-such-page"'), `${loc} links to the missing path`);
    for (const code of ['en', 'fr', 'ar']) assert.match(html, new RegExp(`href="/${code}" hrefLang="${code}"`), `${loc} -> ${code}`);
  }
  for (const p of ['/en/work/no-such-case', '/fr/blog/no-such-post', '/en/services/no-such-service']) {
    assert.equal((await fetch(`${base}${p}`)).status, 404, p);
  }
  const html = await (await fetch(`${base}/en/no-such-page`)).text();
  assert.match(textOf(html), /Page not found/);
});

test('an unprefixed unknown path redirects to its locale, then answers 404', async () => {
  const first = await fetch(`${base}/no-such-page`, { redirect: 'manual' });
  assert.ok([307, 308].includes(first.status), `first hop ${first.status}`);
  assert.match(first.headers.get('location'), /\/en\/no-such-page$/);
  const last = await fetch(`${base}/no-such-page`);
  assert.equal(last.status, 404);
  assert.match(textOf(await last.text()), /Page not found/);
});

test('no dictionary module repeats a top-level key', () => {
  for (const loc of ['en', 'fr', 'ar']) {
    const src = readFileSync(`lib/i18n/dictionaries/${loc}.js`, 'utf8');
    const keys = [...src.matchAll(/^ {2}(\w+):/gm)].map((m) => m[1]);
    const dupes = keys.filter((k, i) => keys.indexOf(k) !== i);
    assert.deepEqual(dupes, [], `${loc} repeats ${dupes.join(', ')}`);
  }
});
