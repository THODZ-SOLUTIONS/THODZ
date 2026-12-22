import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { CASE_STUDIES } from '../lib/content.js';
import { SERVICE_PAGES } from '../lib/services.js';
import { buildLlmsTxt } from '../lib/llms.js';
import { GET, dynamic } from '../app/llms.txt/route.js';

function check(text) {
  assert.ok(text.startsWith('# THODZ SOLUTIONS\n'));
  assert.match(text, /\n> /);
  assert.ok(text.includes('https://thodz.com/en/services/web-development'));
  for (const s of SERVICE_PAGES) assert.ok(text.includes(`https://thodz.com/en/services/${s.slug}`), s.slug);
  for (const c of CASE_STUDIES) assert.ok(text.includes(`https://thodz.com/en/work/${c.slug}`), c.slug);
  for (const p of ['about', 'pricing', 'contact']) assert.ok(text.includes(`https://thodz.com/en/${p}`), p);
  assert.ok(text.includes('https://thodz.com/fr') && text.includes('https://thodz.com/ar'));
  assert.ok(text.includes('support@thodz.com'));
  assert.doesNotMatch(text, /boonka/i);
}

test('the route is static and answers text/plain', async () => {
  assert.equal(dynamic, 'force-static');
  const res = GET();
  assert.equal(res.headers.get('content-type'), 'text/plain; charset=utf-8');
  check(await res.text());
});

test('the text lists every service, visible case study and the other pages', () => check(buildLlmsTxt()));

test('the built output (when present) is the same text', () => {
  const built = '.next/server/app/llms.txt.body';
  if (!existsSync(built)) return;
  check(readFileSync(built, 'utf8'));
});
