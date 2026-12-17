import '../../../../styles/work.css';
import { notFound } from 'next/navigation';
import { getContent, getDictionary } from '@/lib/i18n';
import { LOCALES } from '@/lib/i18n/config';
import { CASE_STUDIES } from '@/lib/content';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { caseStudySchema } from '@/lib/schema';
import { CONTACT } from '@/lib/config';
import JsonLd from '@/components/seo/JsonLd';
import CaseStudy from '@/components/work/CaseStudy';
import ContactClose from '@/components/home/ContactClose';
import MotionProvider from '@/components/motion/MotionProvider';

// Only visible case studies are built; anything else (the retired slugs, any
// case variant, a typo) is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => CASE_STUDIES.map((c) => ({ locale, slug: c.slug })));
}

const DISCOVERY = `mailto:${CONTACT.email}?subject=Discovery%20call`;

const split = (tag) => {
  const [sector, ...rest] = tag.split(' · ');
  return { sector, platform: rest.join(' · ') };
};

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const study = getContent(locale).CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) return {};
  return buildMetadata({
    locale,
    path: `/work/${slug}`,
    title: study.metaTitle || study.title,
    description: study.metaDescription || study.summary,
    image: study.images?.[0]?.src,
  });
}

export default async function CaseStudyPage({ params }) {
  const { locale, slug } = await params;
  const studies = getContent(locale).CASE_STUDIES;
  const i = studies.findIndex((c) => c.slug === slug);
  if (i < 0) notFound();

  const study = studies[i];
  const nextStudy = studies[(i + 1) % studies.length];
  const dict = getDictionary(locale);
  const t = dict.caseStudy;

  return (
    <>
      <JsonLd data={caseStudySchema(study, locale)} />
      <JsonLd
        data={breadcrumbSchema(locale, t.breadcrumbHome, [
          { name: t.breadcrumbWork, path: '/work' },
          { name: study.title, path: `/work/${slug}` },
        ])}
      />
      <CaseStudy
        study={{ ...study, ...split(study.tag) }}
        next={{ title: nextStudy.title, href: `/${locale}/work/${nextStudy.slug}` }}
        t={t}
        backHref={`/${locale}/work`}
      />
      <ContactClose title={dict.services.talkTitle} book={t.startProject} discoveryHref={DISCOVERY} email={CONTACT.email} />
      <MotionProvider />
    </>
  );
}
