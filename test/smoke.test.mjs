import test from 'node:test';
import assert from 'node:assert/strict';
import { getDictionary } from '../lib/i18n/index.js';

test('getDictionary("en") returns an object with a nav key', () => {
  const dict = getDictionary('en');
  assert.equal(typeof dict, 'object');
  assert.ok('nav' in dict);
});
