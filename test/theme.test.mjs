import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { THEME_STORAGE_KEY, resolveTheme, THEME_INIT_SCRIPT } from '../lib/theme.js';

test('storage key', () => {
  assert.equal(THEME_STORAGE_KEY, 'thodz-theme');
});

test('resolveTheme: only "light" is light', () => {
  assert.equal(resolveTheme('light'), 'light');
  assert.equal(resolveTheme('dark'), 'dark');
  assert.equal(resolveTheme(null), 'dark');
  assert.equal(resolveTheme(undefined), 'dark');
  assert.equal(resolveTheme('system'), 'dark');
});

function run(localStorage) {
  const document = { documentElement: { dataset: {} } };
  vm.runInNewContext(THEME_INIT_SCRIPT, { document, localStorage });
  return document.documentElement.dataset.theme;
}

test('init script applies a saved light choice', () => {
  const seen = [];
  const ls = { getItem: (k) => (seen.push(k), 'light') };
  assert.equal(run(ls), 'light');
  assert.deepEqual(seen, ['thodz-theme']);
});

test('init script defaults to dark with nothing saved', () => {
  assert.equal(run({ getItem: () => null }), 'dark');
});

test('init script defaults to dark when localStorage throws', () => {
  assert.equal(run({ getItem() { throw new Error('blocked'); } }), 'dark');
});
