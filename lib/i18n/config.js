// Locale configuration. English is the default and the content source of
// truth (lib/content.js); the others are overlays in lib/i18n.
// Adding a locale means: add it here, add a dictionary, add a content overlay,
// wire both into lib/i18n/index.js, and add a font preload in
// components/shell/Shell.jsx (PRELOAD).

export const LOCALES = ['en', 'fr', 'ar'];
export const DEFAULT_LOCALE = 'en';

// Shown in the language switcher. Each language names itself.
export const LOCALE_NAMES = {
  en: 'English',
  fr: 'Français',
  ar: 'العربية',
};

// Open Graph locale codes per site locale.
export const OG_LOCALES = {
  en: 'en_US',
  fr: 'fr_FR',
  ar: 'ar_DZ',
};

export function localeDir(locale) {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

// Canonical and hreflang are built in lib/seo.js (buildAlternates), next to
// the rest of each page's <head>.
