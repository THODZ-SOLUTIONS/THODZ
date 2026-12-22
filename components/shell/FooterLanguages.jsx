'use client';

import { usePathname } from 'next/navigation';
import { LOCALES, LOCALE_NAMES } from '@/lib/i18n/config';
import { localeSwitchHref, localeCookie } from '@/lib/locale-links';

// Real links: they work without JavaScript. The click only adds the cookie.
export default function FooterLanguages({ locale, label, availability, notFound = false }) {
  const pathname = usePathname() || `/${locale}`;
  return (
    <nav className="footer__langs" aria-label={label}>
      <ul>
        {LOCALES.map((code) => (
          <li key={code}>
            <a
              href={localeSwitchHref(pathname, code, availability, notFound)}
              hrefLang={code}
              lang={code}
              dir={code === 'ar' ? 'rtl' : 'ltr'}
              aria-current={code === locale ? 'page' : undefined}
              onClick={() => {
                document.cookie = localeCookie(code);
              }}
            >
              {LOCALE_NAMES[code]}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
