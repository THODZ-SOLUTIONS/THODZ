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

test('init script agrees with resolveTheme for every input', () => {
  for (const v of ['light', 'dark', 'system', 'garbage', null]) {
    assert.equal(run({ getItem: () => v }), resolveTheme(v), String(v));
  }
  assert.equal(run({ getItem: () => 'light' }), 'light');
});

test('init script reads the storage key', () => {
  const seen = [];
  run({ getItem: (k) => (seen.push(k), null) });
  assert.deepEqual(seen, [THEME_STORAGE_KEY]);
});

test('init script is dark when localStorage throws', () => {
  assert.equal(run({ getItem() { throw new Error('blocked'); } }), resolveTheme(null));
});

test('init script is self-contained', () => {
  assert.ok(!THEME_INIT_SCRIPT.includes('resolveTheme'));
});
