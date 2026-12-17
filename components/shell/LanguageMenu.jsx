'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { LOCALES, LOCALE_NAMES } from '@/lib/i18n/config';
import { localeSwitchHref } from '@/lib/locale-links';

const ONE_YEAR = 60 * 60 * 24 * 365;

export default function LanguageMenu({ locale, label }) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const button = useRef(null);
  const items = useRef([]);

  function show(on, focus) {
    setOpen(on);
    if (on && focus) {
      // Wait for the menu to unhide before moving focus into it.
      requestAnimationFrame(() => {
        const current = LOCALES.indexOf(locale);
        items.current[current >= 0 ? current : 0]?.focus();
      });
    }
  }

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

  function onItemKey(e, k) {
    const n = LOCALES.length;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      items.current[(k + 1) % n]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      items.current[(k - 1 + n) % n]?.focus();
    }
  }

  function choose(target) {
    document.cookie = `NEXT_LOCALE=${target}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
  }

  return (
    <div className="lang" ref={root}>
      <button
        ref={button}
        className="tool tool--lang"
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="lang-menu"
        aria-label={`${label}: ${LOCALE_NAMES[locale]}`}
        onClick={() => show(!open, true)}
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
      <ul className="lang__menu" id="lang-menu" role="menu" aria-label={label} hidden={!open}>
        {LOCALES.map((code, k) => (
          <li role="none" key={code}>
            <a
              ref={(el) => {
                items.current[k] = el;
              }}
              className="lang__item"
              role="menuitemradio"
              aria-checked={code === locale}
              href={localeSwitchHref(pathname, code)}
              hrefLang={code}
              lang={code}
              dir={code === 'ar' ? 'rtl' : 'ltr'}
              onClick={() => choose(code)}
              onKeyDown={(e) => onItemKey(e, k)}
            >
              {LOCALE_NAMES[code]} <small>{code.toUpperCase()}</small>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
