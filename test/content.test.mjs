import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { LOCALES } from '../lib/i18n/config.js';
import * as content from '../lib/content.js';
import { SOCIALS } from '../lib/config.js';

const { TEAM, OPEN_SOURCE, CASE_STUDIES, CASE_STUDIES_ALL, ENGAGEMENTS } = content;

test('three locales', () => {
  assert.deepEqual(LOCALES, ['en', 'fr', 'ar']);
});

test('team of seven from design 5', () => {
  assert.equal(TEAM.length, 7);
  assert.equal(TEAM[0].name, 'Hatem Telli');
  assert.equal(TEAM[0].slug, 'hatem-telli');
  assert.equal(TEAM[0].photo, '/team/hatem-telli.webp');
  assert.equal(TEAM[1].role, 'Co-founder & Mobile Lead Engineer');
  assert.equal(TEAM[4].line, null);
  assert.equal(TEAM[6].slug, 'seifeddine-ch');
  for (const p of TEAM.slice(1)) assert.equal(p.photo, null);
  for (const p of TEAM) assert.match(p.linkedin, /^https:\/\/www\.linkedin\.com\/in\//);
});

test('boonka and giftili are gone from the case studies', () => {
  assert.ok(!CASE_STUDIES_ALL.some((c) => c.slug === 'boonka'));
  assert.ok(!CASE_STUDIES_ALL.some((c) => c.slug === 'giftili'));
  assert.equal(CASE_STUDIES_ALL.length, 18);
  assert.equal(CASE_STUDIES.length, 18);
});

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (['node_modules', '.next', '.git', '.superpowers'].includes(name)) continue;
    const p = join(dir, name);
    out.push(p);
    if (statSync(p).isDirectory()) walk(p, out);
  }
  return out;
}

test('no boonka anywhere in lib/, content/ or public/ file names, except the redirect rule', () => {
  for (const dir of ['lib', 'content']) {
    for (const p of walk(dir)) {
      if (p === join('lib', 'redirects.js')) continue;
      if (statSync(p).isFile() && /\.(js|mjs|md|mdx|json)$/.test(p)) {
        assert.ok(!/boonka/i.test(readFileSync(p, 'utf8')), `boonka in ${p}`);
      }
    }
  }
  for (const p of walk('public')) assert.ok(!/boonka/i.test(p), `boonka in ${p}`);
});

test('16 socials, 12 packages', () => {
  assert.equal(SOCIALS.length, 16);
  assert.equal(SOCIALS[0].name, 'LinkedIn');
  assert.equal(SOCIALS[15].url, 'https://www.pinterest.com/thodzsolutions');
  assert.equal(OPEN_SOURCE.length, 12);
  const groups = Object.groupBy(OPEN_SOURCE, (p) => p.group);
  assert.deepEqual(
    [groups.ui.length, groups.tools.length, groups.reliability.length],
    [5, 4, 3]
  );
  for (const p of OPEN_SOURCE) assert.ok(p.name && p.line && Number.isInteger(p.points));
});

test('the $200 starting price is set', () => {
  assert.equal(ENGAGEMENTS.filter((e) => e.startingAt === 200).length, 1);
  assert.ok(ENGAGEMENTS.every((e) => !('placeholderPrice' in e)));
});

test('placeholder testimonials and clients are not exported', () => {
  assert.ok(!('TESTIMONIALS' in content));
  assert.ok(!('CLIENTS' in content));
});
