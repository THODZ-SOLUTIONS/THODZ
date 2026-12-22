import { LOCALES, localeDir } from './i18n/config.js';

// '/fr/work/sahafood' + 'ar' -> '/ar/work/sahafood'; '/en' + 'fr' -> '/fr'.
// A path with no locale segment gets the target locale put in front.
//
// `availability` maps a locale-less path ('/blog', '/blog/some-slug') to the
// locales it exists in. When the target locale is missing for a mapped path
// the link falls back to the nearest page that does exist: a post goes to the
// target's blog index when it has one, and everything else goes to the
// target's home. Unmapped paths are assumed to exist everywhere.
//
// `notFound`: the page is the 404, so the same path does not exist in any
// language either; every link goes to that language's home.
export function localeSwitchHref(pathname, target, availability, notFound = false) {
  if (notFound) return `/${target}`;
  const parts = String(pathname || '/').split('/').filter(Boolean);
  if (LOCALES.includes(parts[0])) parts.shift();
  const rest = '/' + parts.join('/');
  const have = availability?.[rest];
  if (have && !have.includes(target)) {
    if (parts[0] === 'blog' && parts.length > 1 && availability['/blog']?.includes(target)) {
      return `/${target}/blog`;
    }
    return `/${target}`;
  }
  return '/' + [target, ...parts].join('/');
}

export function htmlAttrs(locale) {
  return { lang: locale, dir: localeDir(locale) };
}

// Cookie the middleware reads to remember a visitor's chosen language.
export function localeCookie(target) {
  return `NEXT_LOCALE=${target}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
}
