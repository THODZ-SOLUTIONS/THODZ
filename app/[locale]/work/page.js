import '../../../styles/work.css';
import { getContent, getDictionary } from '@/lib/i18n';
import { CONTACT, discoveryHref } from '@/lib/config';
import { DECK_ORDER, DECK_SHOTS, EXTRA_PROJECTS, shotByName } from '@/lib/showcase';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { fill } from '@/lib/fill';
import { splitTag as split } from '@/lib/prose';
import JsonLd from '@/components/seo/JsonLd';
import WorkIndex from '@/components/work/WorkIndex';
import ContactClose from '@/components/home/ContactClose';
import MotionProvider from '@/components/motion/MotionProvider';


export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale).work;
  return buildMetadata({ locale, path: '/work', title: t.metaTitle, description: t.metaDescription, shareDescription: t.ogDescription });
}

export default async function WorkPage({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const t = dict.work;
  const cs = dict.caseStudy;
  const studies = getContent(locale).CASE_STUDIES;
  // Short names come from the localized case studies (`name`); the home
  // dictionary block owns each deck card's line, sector, platform and alt text.
  const home = dict.homePage.work;

  const deck = DECK_ORDER.map((slug) => {
    const c = studies.find((x) => x.slug === slug);
    const copy = home.items[slug];
    return {
      slug,
      name: c.name,
      line: copy.line,
      sector: copy.sector,
      platform: copy.platform,
      href: `/${locale}/work/${slug}`,
      readLabel: fill(home.read, { name: c.name }),
      shots: DECK_SHOTS[slug].map((n, i) => ({ ...shotByName(slug, n), alt: copy.alts[i] })),
      phones: c.category === 'Mobile',
    };
  });

  const rest = studies.filter((c) => !DECK_ORDER.includes(c.slug));
  const more = [
    ...rest.map((c) => {
      const copy = home.moreItems[c.slug];
      const tag = split(c.tag);
      return { name: c.name, sector: copy?.sector ?? tag.sector, platform: copy?.platform ?? tag.platform, href: `/${locale}/work/${c.slug}` };
    }),
    ...EXTRA_PROJECTS.map((x) => {
      const copy = home.moreItems[x.slug];
      return { name: copy.name, sector: copy.sector, platform: copy.platform, href: x.href };
    }),
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, cs.breadcrumbHome, [{ name: cs.breadcrumbWork, path: '/work' }])} />
      <WorkIndex title={t.headTitle} lead={t.headSub} deck={deck} more={more} moreTitle={t.gridHeading} />
      <ContactClose title={dict.services.talkTitle} book={cs.startProject} discoveryHref={discoveryHref(dict.contactPage.subject)} email={CONTACT.email} />
      <MotionProvider />
    </>
  );
}
