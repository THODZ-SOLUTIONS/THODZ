import '../../../styles/pages.css';
import { getContent, getDictionary } from '@/lib/i18n';
import { CONTACT, discoveryHref } from '@/lib/config';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import PageHead from '@/components/pages/PageHead';
import Values from '@/components/pages/Values';
import Steps from '@/components/pages/Steps';
import TeamCarousel from '@/components/home/TeamCarousel';
import ContactClose from '@/components/home/ContactClose';
import MotionProvider from '@/components/motion/MotionProvider';


const copy = (locale) => {
  const d = getDictionary(locale);
  return { t: d.aboutPage, home: d.homePage, d };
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
      <ContactClose title={t.contactTitle} book={home.contact.book} discoveryHref={discoveryHref(d.contactPage.subject)} email={CONTACT.email} />
      <MotionProvider />
    </>
  );
}
