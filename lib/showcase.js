// What the home page shows for each project, built only from the showcase
// captures in lib/showcase-data.js: real 1440x900 desktop shots and real
// 390x844 phone shots, taken from each project's repository.
import { SHOWCASE } from './showcase-data';

// The work deck, in thodz.com's order. Every entry needs a case study and captures.
export const DECK_ORDER = [
  'sadjia-ceram',
  'logistics-dashboard',
  'ability-beyond-disability',
  'little-hafiz',
  'sahafood',
  'tradevirtual',
];

// Projects in the browser that have no case study page. Text lives in the
// dictionaries (t.home.extraProjects[slug]); the link goes to the repository.
export const EXTRA_PROJECTS = [
  { slug: 'thodz-social', category: 'Web', href: 'https://github.com/tellihatem/THODZ_Social_Media' },
];

const pick = (img) => (img ? { src: img.src, w: img.w, h: img.h, label: img.label, top: img.top, bottom: img.bottom } : null);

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

/** Every capture for a case study page: { desktop: [...], mobile: [...] }. */
export function galleryShots(slug) {
  const s = SHOWCASE[slug];
  return s ? { desktop: s.desktop, mobile: s.mobile } : { desktop: [], mobile: [] };
}

/** Cover images for a browser card: desktop shots, else phone shots. */
export function coverShots(slug) {
  const s = SHOWCASE[slug];
  if (!s) return { kind: 'none', shots: [] };
  if (s.desktop.length) return { kind: 'desktop', shots: s.desktop.map(pick) };
  return { kind: 'mobile', shots: s.mobile.map(pick) };
}

/**
 * Cards for the project browser (home and /work): every case study plus the
 * extra projects, the ones with captures first. `extraText` is the locale's
 * dictionary entry for the extras (t.home.extraProjects).
 */
export function buildBrowseItems(studies, locale, extraText) {
  return [
    ...studies.map((c) => ({
      slug: c.slug,
      title: c.title,
      tag: c.tag,
      category: c.category,
      summary: c.summary,
      stack: c.stack || [],
      href: `/${locale}/work/${c.slug}`,
      cover: coverShots(c.slug),
    })),
    ...EXTRA_PROJECTS.map((x) => ({ ...x, ...extraText[x.slug], cover: coverShots(x.slug) })),
  ].sort((a, b) => (b.cover.kind !== 'none') - (a.cover.kind !== 'none'));
}

// The screen(s) the home deck shows for each project, by capture name. Phone
// apps show two screens side by side; everything else shows one desktop shot.
export const DECK_SHOTS = {
  'sadjia-ceram': ['desktop-selection-estimate'],
  'logistics-dashboard': ['desktop-overview'],
  'ability-beyond-disability': ['desktop-home'],
  'little-hafiz': ['mobile-memorize-path', 'mobile-home'],
  sahafood: ['mobile-home-restaurants', 'mobile-restaurant'],
  tradevirtual: ['desktop-trade-order'],
};

/** One capture of a project by name ('desktop-home'), or null. */
export function shotByName(slug, name) {
  const s = SHOWCASE[slug];
  if (!s) return null;
  const found = [...s.desktop, ...s.mobile].find((x) => x.src.endsWith(`/${name}.webp`));
  return found ? pick(found) : null;
}
