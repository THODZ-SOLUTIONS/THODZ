import { LOCALES, DEFAULT_LOCALE } from './i18n/config.js';
import { SITE_URL } from './config.js';

// Every redirect rule for the site, as one pure function. middleware.js only
// adapts the request to it. One hop always: when several rules apply (www host,
// retired locale, trailing slash) the result goes straight to the final target.

// Locales the old site served and the new one does not.
export const RETIRED_LOCALES = ['es', 'de', 'nl', 'ja', 'pt'];
// Landing pages that no longer exist; they go to their locale's home.
export const RETIRED_PATHS = ['hire-full-stack-developers', 'nearshore-development-algeria'];
// Case studies pulled from the site; they go to the work index.
export const RETIRED_CASE_STUDIES = ['giftili', 'boonka'];

const LOCALE_COOKIE_VALUES = LOCALES;
// Generated files: served as-is on the apex, never given a locale prefix.
const FILE_ROUTES = ['/robots.txt', '/sitemap.xml', '/favicon.ico'];

const SITE_HOST = new URL(SITE_URL).hostname;

// Cookie first, then Accept-Language by weight (q=0 means refused; ties keep
// header order), matching the primary language subtag exactly, then English.
function detectLocale(cookieLocale, acceptLanguage) {
  if (LOCALES.includes(cookieLocale)) return cookieLocale;
  const ranked = (acceptLanguage || '')
    .split(',')
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(';');
      let q = 1;
      for (const param of params) {
        const m = param.trim().match(/^q\s*=\s*(.+)$/i);
        if (m) q = Number(m[1]);
      }
      return { code: tag.trim().split('-')[0].toLowerCase(), q, index };
    })
    .filter((e) => e.code && Number.isFinite(e.q) && e.q > 0)
    .sort((x, y) => y.q - x.q || x.index - y.index);
  for (const { code } of ranked) if (LOCALES.includes(code)) return code;
  return DEFAULT_LOCALE;
}

// Returns { status: 307 | 308, location } | { status: 404 } | null (null = serve).
export function resolveRequest({ pathname, search = '', host = '', cookieLocale, acceptLanguage }) {
  if (
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname === '/api/contact' ||
    pathname === '/api/contact/'
  ) {
    return { status: 404 };
  }

  // One canonical host: www, and the apex on a non-standard port (Cloudflare
  // proxies extra ports for every hostname), redirect to https://thodz.com.
  const wrongHost = host.startsWith('www.') || host.startsWith(`${SITE_HOST}:`);

  let target = pathname;
  let visitorDependent = false;
  if (!FILE_ROUTES.includes(pathname)) {
    const segments = pathname.split('/').filter(Boolean);
    const first = (segments[0] || '').toLowerCase();
    let locale;
    let rest;
    if (LOCALES.includes(first)) {
      locale = first; // also fixes a mis-cased /EN
      rest = segments.slice(1);
    } else if (RETIRED_LOCALES.includes(first)) {
      locale = DEFAULT_LOCALE;
      rest = segments.slice(1);
    } else {
      // The target depends on the visitor, so the redirect must stay temporary.
      visitorDependent = true;
      locale = detectLocale(cookieLocale, acceptLanguage);
      rest = segments;
    }

    if (rest.length === 1 && RETIRED_PATHS.includes(rest[0])) {
      rest = [];
    } else if (rest.length === 2 && rest[0] === 'work' && RETIRED_CASE_STUDIES.includes(rest[1])) {
      rest = ['work'];
    }
    target = '/' + [locale, ...rest].join('/');
  }

  if (!wrongHost && target === pathname) return null;
  return { status: visitorDependent ? 307 : 308, location: `${wrongHost ? SITE_URL : ''}${target}${search}` };
}
