import '../../../styles/pages.css';
import { getContent, getDictionary } from '@/lib/i18n';
import en from '@/lib/i18n/dictionaries/en';
import { CONTACT } from '@/lib/config';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import PageHead from '@/components/pages/PageHead';
import Values from '@/components/pages/Values';
import Steps from '@/components/pages/Steps';
import TeamCarousel from '@/components/home/TeamCarousel';
import ContactClose from '@/components/home/ContactClose';
import MotionProvider from '@/components/motion/MotionProvider';

const DISCOVERY = `mailto:${CONTACT.email}?subject=Discovery%20call`;

// French and Arabic copy for these pages is written in Task 13 (see
// PENDING_TASK13 in scripts/check-i18n.mjs); until then they read the English block.
const copy = (locale) => {
  const d = getDictionary(locale);
  return { t: d.aboutPage || en.aboutPage, home: d.homePage || en.homePage, d };
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const { t } = copy(locale);
  return buildMetadata({ locale, path: '/about', title: t.metaTitle, description: t.metaDescription, shareDescription: t.ogDescription });
}

export default async function AboutPage({ params }) {
  const { locale } = await params;
  const { t, home, d } = copy(locale);
  const content = getContent(locale);

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, d.caseStudy.breadcrumbHome, [{ name: d.nav.about, path: '/about' }])} />
      <PageHead title={t.title} lead={t.lead} />
      <TeamCarousel team={content.TEAM} t={home.team} />
      <Values title={t.valuesTitle} items={content.VALUES} />
      <Steps title={t.processTitle} steps={content.TIMELINE} />
      <ContactClose title={t.contactTitle} book={home.contact.book} discoveryHref={DISCOVERY} email={CONTACT.email} />
      <MotionProvider />
    </>
  );
}
