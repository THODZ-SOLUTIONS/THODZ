import { LOCALES, localeDir } from './i18n/config.js';

// '/fr/work/sahafood' + 'ar' -> '/ar/work/sahafood'; '/en' + 'fr' -> '/fr'.
// A path with no locale segment gets the target locale put in front.
export function localeSwitchHref(pathname, target) {
  const parts = String(pathname || '/').split('/').filter(Boolean);
  if (LOCALES.includes(parts[0])) parts.shift();
  return '/' + [target, ...parts].join('/');
}

export function htmlAttrs(locale) {
  return { lang: locale, dir: localeDir(locale) };
}
