import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = (p) => readFileSync(p, 'utf8');
const staticImport = (s, mod) => new RegExp(`^\\s*import\\s[^;]*from\\s*['"]${mod}(?:/[^'"]*)?['"]`, 'm').test(s);

test('MotionProvider loads gsap, ScrollTrigger and lenis only with dynamic import()', () => {
  const s = src('components/motion/MotionProvider.jsx');
  assert.equal(staticImport(s, 'gsap'), false, 'static import from gsap');
  assert.equal(staticImport(s, 'lenis'), false, 'static import from lenis');
  assert.match(s, /import\('gsap'\)/);
  assert.match(s, /import\('gsap\/ScrollTrigger'\)/);
  assert.match(s, /import\('lenis'\)/);
  assert.match(s, /requestIdleCallback/);
  assert.match(s, /cancelled/);
});

test('HairlineMark loads its figure with dynamic import() when idle', () => {
  const s = src('components/home/HairlineMark.jsx');
  assert.equal(staticImport(s, '@/lib/hairline/thodz-mark'), false);
  assert.match(s, /import\('@\/lib\/hairline\/thodz-mark'\)/);
  assert.match(s, /requestIdleCallback/);
});
