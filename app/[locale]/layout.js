import '../../styles/fonts.css';
import '../../styles/tokens.css';
import '../../styles/base.css';
import '../../styles/type.css';
import '../../styles/shell.css';
import '../../styles/home.css';
import { notFound } from 'next/navigation';
import { LOCALES, DEFAULT_LOCALE } from '@/lib/i18n/config';
import { getBlogLocales } from '@/lib/blog';
import { localeAvailability } from '@/lib/locale-availability';
import { SITE_URL } from '@/lib/config';
import { getDictionary } from '@/lib/i18n';
import { THEME_INIT_SCRIPT } from '@/lib/theme';
import { htmlAttrs } from '@/lib/locale-links';
import SkipLink from '@/components/shell/SkipLink';
import Nav from '@/components/shell/Nav';
import Footer from '@/components/shell/Footer';
import JsonLd from '@/components/seo/JsonLd';
import { organizationSchema, websiteSchema } from '@/lib/schema';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const metadata = {
  // Resolves the relative share-card path in every page's metadata.
  metadataBase: new URL(SITE_URL),
  title: 'THODZ',
};

// Fonts above the fold: Satoshi regular and medium for Latin scripts,
// Alexandria for Arabic.
const PRELOAD = {
  en: ['satoshi-400', 'satoshi-500'],
  fr: ['satoshi-400', 'satoshi-500'],
  ar: ['alexandria-100-900-arabic'],
};

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!LOCALES.includes(locale)) notFound();
  const dict = getDictionary(locale);
  const n = dict.nav;

  // The blog exists only in the languages it has posts in. Elsewhere (Arabic)
  // the link goes to the English index and says so with hreflang, rather than
  // pointing at a page that is not built.
  const blogLink = getBlogLocales().includes(locale)
    ? { href: `/${locale}/blog`, label: n.blog }
    : { href: `/${DEFAULT_LOCALE}/blog`, label: n.blog, hreflang: DEFAULT_LOCALE };
  const pages = [
    { href: `/${locale}/services`, label: n.services },
    { href: `/${locale}/work`, label: n.work },
    { href: `/${locale}/about`, label: n.about },
    { href: `/${locale}/pricing`, label: n.pricing },
    blogLink,
  ];
  const availability = localeAvailability();
  const labels = {
    main: n.mainLabel,
    home: n.home,
    language: n.languageLabel,
    letsTalk: n.letsTalk,
    toLight: n.switchToLight,
    toDark: n.switchToDark,
    openMenu: n.openMenu,
    closeMenu: n.closeMenu,
  };

  return (
    <html {...htmlAttrs(locale)} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {PRELOAD[locale].map((f) => (
          <link key={f} rel="preload" href={`/fonts/${f}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
      </head>
      <body>
        <JsonLd data={organizationSchema(locale)} />
        <JsonLd data={websiteSchema()} />
        <SkipLink label={n.skip} />
        <Nav locale={locale} links={pages} labels={labels} availability={availability} />
        <main id="main">{children}</main>
        <Footer locale={locale} dict={dict} links={pages} year={new Date().getFullYear()} availability={availability} />
      </body>
    </html>
  );
}
