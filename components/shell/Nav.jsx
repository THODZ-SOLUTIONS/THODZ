'use client';

import { useEffect, useRef } from 'react';
import LanguageMenu from './LanguageMenu';
import ThemeToggle from './ThemeToggle';
import MobileMenu from './MobileMenu';

// Nav bar. A solid ground appears once the page has moved (class toggled on
// the header, no re-render per scroll event).
export default function Nav({ locale, links, labels, availability, notFound = false }) {
  const header = useRef(null);

  useEffect(() => {
    const onScroll = () => header.current?.classList.toggle('is-scrolled', window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="nav" ref={header}>
      <nav className="container nav__bar" aria-label={labels.main}>
        <a className="nav__brand" href={`/${locale}`} aria-label={labels.home}>
          <img className="logo-on-dark" src="/assets/logo-full-dark.svg" width="193" height="64" alt="THODZ" />
          <img className="logo-on-light" src="/assets/logo-full.svg" width="193" height="64" alt="THODZ" />
        </a>
        <ul className="nav__links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} hrefLang={l.hreflang}>{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="nav__tools">
          <LanguageMenu locale={locale} label={labels.language} availability={availability} notFound={notFound} />
          <ThemeToggle toLight={labels.toLight} toDark={labels.toDark} />
        </div>
        <a className="btn btn--small" href={`/${locale}/contact`}>
          {labels.letsTalk}
        </a>
        <MobileMenu links={links} cta={{ href: `/${locale}/contact`, label: labels.letsTalk }} openLabel={labels.openMenu} closeLabel={labels.closeMenu} />
      </nav>
    </header>
  );
}
