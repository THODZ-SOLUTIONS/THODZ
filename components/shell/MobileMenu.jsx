'use client';

import { useEffect, useRef, useState } from 'react';

// Below 60rem the page links live in a disclosure panel. Hidden by CSS above
// that width. Without JavaScript the footer's Site column is the fallback.
export default function MobileMenu({ links, cta, openLabel, closeLabel }) {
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
      className="mnav"
      ref={root}
      onBlur={(e) => {
        if (open && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        className="tool tool--menu"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          {open ? (
            <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          )}
        </svg>
      </button>
      <ul className="mnav__panel" id="mobile-menu" hidden={!open}>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} hrefLang={l.hreflang} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          </li>
        ))}
        <li className="mnav__cta">
          <a href={cta.href} onClick={() => setOpen(false)}>
            {cta.label}
          </a>
        </li>
      </ul>
    </div>
  );
}
