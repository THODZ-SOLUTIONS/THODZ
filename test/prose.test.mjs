import test from 'node:test';
import assert from 'node:assert/strict';
import { chunk, sentences, firstSentence, splitTag } from '../lib/prose.js';
import { getContent } from '../lib/i18n/index.js';

const norm = (s) => s.replace(/\s+/g, ' ').trim();

test('dotted names and numbers stay whole', () => {
  assert.deepEqual(sentences('A Next.js dashboard for v1.2 at 1024 × 646. Done.'), ['A Next.js dashboard for v1.2 at 1024 × 646.', 'Done.']);
  assert.equal(firstSentence('We use Next.js here. Then more.'), 'We use Next.js here.');
});

test('? and the Arabic question mark end sentences; closing quotes stay attached', () => {
  assert.deepEqual(sentences('Why? Because.'), ['Why?', 'Because.']);
  assert.deepEqual(sentences('لماذا؟ لأن.'), ['لماذا؟', 'لأن.']);
  assert.deepEqual(sentences('He said “go.” Then left.'), ['He said “go.”', 'Then left.']);
});

test('splitTag', () => assert.deepEqual(splitTag('Retail · Web'), { sector: 'Retail', platform: 'Web' }));

for (const locale of ['en', 'fr', 'ar']) {
  test(`${locale}: chunks rejoin to the source for every prose field`, () => {
    for (const c of getContent(locale).CASE_STUDIES) {
      for (const f of ['challenge', 'approach', 'result']) {
        if (!c[f]) continue;
        const blocks = chunk(c[f]);
        assert.equal(blocks.join(' '), norm(c[f]), `${c.slug}.${f}`);
        for (const b of blocks) assert.ok(!/^[a-z]/.test(b) || /^[a-z]/.test(c[f]), `${c.slug}.${f} block starts mid-sentence: ${b.slice(0, 20)}`);
      }
    }
  });
}
