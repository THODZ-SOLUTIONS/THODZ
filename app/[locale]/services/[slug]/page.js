import '../../../../styles/services.css';
import { notFound } from 'next/navigation';
import { getContent, getDictionary } from '@/lib/i18n';
import en from '@/lib/i18n/dictionaries/en';
import { SERVICE_PAGES, SERVICE_LOCALES } from '@/lib/services';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { serviceSchema } from '@/lib/schema';
import { CONTACT } from '@/lib/config';
import { coverShots } from '@/lib/showcase';
import JsonLd from '@/components/seo/JsonLd';
import ServicePage from '@/components/services/ServicePage';
import ContactClose from '@/components/home/ContactClose';
import MotionProvider from '@/components/motion/MotionProvider';

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_LOCALES.flatMap((locale) => SERVICE_PAGES.map((s) => ({ locale, slug: s.slug })));
}

const find = (locale, slug) => getContent(locale).SERVICE_PAGES.find((s) => s.slug === slug);

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const service = find(locale, slug);
  if (!service) return {};
  return buildMetadata({
    locale,
    path: `/services/${slug}`,
    locales: SERVICE_LOCALES,
    title: service.metaTitle || service.title,
    description: service.metaDescription || service.summary,
  });
}

export default async function ServiceDetail({ params }) {
  const { locale, slug } = await params;
  const service = find(locale, slug);
  if (!service) notFound();

  const dict = getDictionary(locale);
  const t = { ...dict.services, book: (dict.servicesPage || en.servicesPage).book };
  const studies = getContent(locale).CASE_STUDIES;
  // Only proof that is a visible case study; CASE_STUDIES already drops hidden ones.
  const proof = service.proof
    .map((s) => studies.find((c) => c.slug === s))
    .filter(Boolean)
    .map((c) => {
      const cover = coverShots(c.slug);
      const first = cover.shots[0];
      return {
        slug: c.slug,
        title: c.title,
        summary: c.summary,
        tag: c.tag,
        href: `/${locale}/work/${c.slug}`,
        shot: first ? { ...first, phone: cover.kind === 'mobile' } : null,
      };
    });

  const discovery = `mailto:${CONTACT.email}?subject=Discovery%20call`;

  return (
    <>
      <JsonLd data={serviceSchema(service, locale)} />
      <JsonLd
        data={breadcrumbSchema(locale, t.breadcrumbHome, [
          { name: t.breadcrumbServices, path: '/services' },
          { name: service.title, path: `/services/${slug}` },
        ])}
      />
      <ServicePage service={service} t={t} proof={proof} backHref={`/${locale}/services`} discoveryHref={discovery} />
      <ContactClose title={t.talkTitle} book={t.book} discoveryHref={discovery} email={CONTACT.email} />
      <MotionProvider />
    </>
  );
}
