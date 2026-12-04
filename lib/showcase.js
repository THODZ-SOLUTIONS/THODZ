// What the home page shows for each project, built only from the showcase
// captures in lib/showcase-data.js: real 1440x900 desktop shots and real
// 390x844 phone shots, taken from each project's repository.
import { SHOWCASE } from './showcase-data';

// The work deck, in order. Every entry needs a case study and captures.
export const DECK_ORDER = [
  'logistics-dashboard',
  'sahafood',
  'thodz-builder',
  'little-hafiz',
  'sadjia-ceram',
  'ability-beyond-disability',
];

// Projects in the browser that have no case study page. Text lives in the
// dictionaries (t.home.extraProjects[slug]); the link goes to the repository.
export const EXTRA_PROJECTS = [
  { slug: 'thodz-social', category: 'Web', href: 'https://github.com/tellihatem/THODZ_Social_Media' },
];

const pick = (img) => (img ? { src: img.src, w: img.w, h: img.h } : null);

/**
 * Device screens for a project: a laptop with a phone in front when there
 * are desktop captures, or two phones for an app that only runs on phones.
 */
export function deviceShots(slug) {
  const s = SHOWCASE[slug];
  if (!s) return { laptop: null, phones: [] };
  if (s.desktop.length) return { laptop: pick(s.desktop[0]), phones: s.mobile.slice(0, 1).map(pick) };
  return { laptop: null, phones: s.mobile.slice(0, 2).map(pick) };
}

/** Cover images for a browser card: desktop shots, else phone shots. */
export function coverShots(slug) {
  const s = SHOWCASE[slug];
  if (!s) return { kind: 'none', shots: [] };
  if (s.desktop.length) return { kind: 'desktop', shots: s.desktop.map(pick) };
  return { kind: 'mobile', shots: s.mobile.map(pick) };
}
