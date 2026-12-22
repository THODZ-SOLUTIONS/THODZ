import { notFound } from 'next/navigation';
import { LOCALES } from '@/lib/i18n/config';
import { SITE_URL } from '@/lib/config';
import Shell from '@/components/shell/Shell';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const metadata = {
  // Resolves the relative share-card path in every page's metadata.
  metadataBase: new URL(SITE_URL),
  title: 'THODZ',
};

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!LOCALES.includes(locale)) notFound();
  return <Shell locale={locale}>{children}</Shell>;
}
