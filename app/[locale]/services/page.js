import '../../../styles/services.css';
import { getContent, getDictionary } from '@/lib/i18n';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { CONTACT } from '@/lib/config';
import JsonLd from '@/components/seo/JsonLd';
import ServiceIndex from '@/components/services/ServiceIndex';
import ContactClose from '@/components/home/ContactClose';
import MotionProvider from '@/components/motion/MotionProvider';
import en from '@/lib/i18n/dictionaries/en';

const DISCOVERY = `mailto:${CONTACT.email}?subject=Discovery%20call`;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale).services;
  return buildMetadata({ locale, path: '/services', title: t.metaTitle, description: t.metaDescription, shareDescription: t.ogDescription });
}

export default async function ServicesPage({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale).services;
  const book = (getDictionary(locale).servicesPage || en.servicesPage).book;
  const services = getContent(locale).SERVICE_PAGES.map((s) => ({
    slug: s.slug,
    title: s.title,
    summary: s.summary,
    href: `/${locale}/services/${s.slug}`,
  }));

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, t.breadcrumbHome, [{ name: t.breadcrumbServices, path: '/services' }])} />
      <ServiceIndex title={t.headTitle} lead={t.headSub} services={services} more={t.readMore} />
      <ContactClose title={t.talkTitle} book={book} discoveryHref={DISCOVERY} email={CONTACT.email} />
      <MotionProvider />
    </>
  );
}
