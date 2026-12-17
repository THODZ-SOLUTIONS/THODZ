import { CONTACT, PRODUCTS } from '@/lib/config';
import FooterLanguages from './FooterLanguages';
import SocialIcons, { Icon } from './SocialIcons';

export default function Footer({ locale, dict, links, year, availability, notFound = false }) {
  const f = dict.footer;
  return (
    <footer className="footer" data-footer>
      <div className="container footer__inner" data-footer-inner>
        <div className="footer__brand">
          <img className="footer__logo logo-on-dark" src="/assets/logo-full-dark.svg" width="193" height="64" alt="THODZ SOLUTIONS" />
          <img className="footer__logo logo-on-light" src="/assets/logo-full.svg" width="193" height="64" alt="THODZ SOLUTIONS" />
          <p className="footer__line">{f.brandLine}</p>
          <p className="footer__place">{f.place}</p>
        </div>
        <nav aria-label={f.site}>
          <p className="footer__title">{f.site}</p>
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} hrefLang={l.hreflang}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={f.contact}>
          <p className="footer__title">{f.contact}</p>
          <ul>
            <li>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <a href={`tel:${CONTACT.phoneE164}`} dir="ltr">{CONTACT.phoneDisplay}</a>
            </li>
            <li>
              <a className="footer__wa" href={`https://wa.me/${CONTACT.whatsapp}`} rel="noreferrer" target="_blank">
                <Icon name="whatsapp" size={16} />
                WhatsApp
              </a>
            </li>
            <li>
              <a href={PRODUCTS[0].url} rel="noreferrer" target="_blank">{PRODUCTS[0].name}</a>
            </li>
          </ul>
        </nav>
        <div className="footer__social">
          <p className="footer__title" id="social-title">{f.follow}</p>
          <SocialIcons labelledBy="social-title" />
        </div>
        <div className="footer__legal">
          <p>
            © {year} THODZ SOLUTIONS. {f.rights}
          </p>
          <FooterLanguages locale={locale} label={dict.nav.languageLabel} availability={availability} notFound={notFound} />
          <ul className="footer__policies">
            <li><a href={`/${locale}/privacy`}>{f.privacy}</a></li>
            <li><a href={`/${locale}/terms`}>{f.terms}</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
