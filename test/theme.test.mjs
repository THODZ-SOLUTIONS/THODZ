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

function run(localStorage, search = '') {
  const classes = new Set();
  const document = { documentElement: { dataset: {}, classList: { add: (c) => classes.add(c) } } };
  const writes = [];
  const storage = { ...localStorage, setItem: (k, v) => writes.push([k, v]) };
  vm.runInNewContext(THEME_INIT_SCRIPT, { document, localStorage: storage, location: { search }, URLSearchParams });
  run.classes = classes;
  run.writes = writes;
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

test('?theme=light and ?theme=dark win over the saved choice, without saving', () => {
  assert.equal(run({ getItem: () => 'dark' }, '?theme=light'), 'light');
  assert.equal(run({ getItem: () => 'light' }, '?theme=dark'), 'dark');
  assert.equal(run({ getItem: () => null }, '?x=1&theme=light'), 'light');
  assert.deepEqual(run.writes, []);
});

test('any other ?theme value falls back to the saved choice', () => {
  assert.equal(run({ getItem: () => 'light' }, '?theme=blue'), 'light');
  assert.equal(run({ getItem: () => null }, '?theme='), 'dark');
  assert.equal(run({ getItem: () => null }, ''), 'dark');
});

test('init script survives a missing location', () => {
  const document = { documentElement: { dataset: {}, classList: { add() {} } } };
  vm.runInNewContext(THEME_INIT_SCRIPT, { document, localStorage: { getItem: () => 'light' }, URLSearchParams });
  assert.equal(document.documentElement.dataset.theme, 'light');
});

test('init script marks the page as script-enabled before paint', () => {
  run({ getItem: () => null });
  assert.ok(run.classes.has('js'));
});
