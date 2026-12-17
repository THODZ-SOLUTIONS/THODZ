'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { LOCALES, LOCALE_NAMES } from '@/lib/i18n/config';
import { localeSwitchHref, localeCookie } from '@/lib/locale-links';

// Disclosure: a button that shows a plain list of links. Without JavaScript
// the footer's language row is the way to switch (see FooterLanguages).
export default function LanguageMenu({ locale, label, availability, notFound = false }) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const button = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onClick = (e) => {
      if (root.current && !root.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [open]);

  return (
    <div
      className="lang"
      ref={root}
      onBlur={(e) => {
        // Tabbing out of the disclosure closes it.
        if (open && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        className="tool tool--lang"
        type="button"
        aria-expanded={open}
        aria-controls="lang-menu"
        aria-label={`${label}: ${LOCALE_NAMES[locale]}`}
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
        <span className="tool__code">{locale.toUpperCase()}</span>
        <svg className="tool__chev" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
          <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <ul className="lang__menu" id="lang-menu" hidden={!open}>
        {LOCALES.map((code) => (
          <li key={code}>
            <a
              className="lang__item"
              href={localeSwitchHref(pathname, code, availability, notFound)}
              hrefLang={code}
              lang={code}
              dir={code === 'ar' ? 'rtl' : 'ltr'}
              aria-current={code === locale ? 'page' : undefined}
              onClick={() => {
                document.cookie = localeCookie(code);
              }}
            >
              {LOCALE_NAMES[code]} <small>{code.toUpperCase()}</small>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
