import VARIANTS from './image-variants.js';

// Responsive sources for a content screenshot. The variants (-640, -1280) are
// made by scripts/image-variants.mjs, which also writes the manifest this reads
// (a manifest, not fs, so it works in the Worker). Returns props to spread on
// an <img>: { srcSet, sizes } when variants exist, {} when they do not, so the
// plain src still works for any image without them.
export function srcSetFor(src, sizes) {
  const entry = VARIANTS[src];
  if (!entry) return {};
  const dot = src.lastIndexOf('.');
  const base = src.slice(0, dot);
  const parts = entry.sizes.map((s) => `${base}-${s}.webp ${s}w`);
  parts.push(`${src} ${entry.w}w`);
  return { srcSet: parts.join(', '), sizes: sizes || '100vw' };
}
