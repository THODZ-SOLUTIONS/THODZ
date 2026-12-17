import '../../../styles/work.css';
import { getContent, getDictionary } from '@/lib/i18n';
import en from '@/lib/i18n/dictionaries/en';
import { CONTACT } from '@/lib/config';
import { DECK_ORDER, DECK_SHOTS, EXTRA_PROJECTS, shotByName } from '@/lib/showcase';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { fill } from '@/lib/fill';
import JsonLd from '@/components/seo/JsonLd';
import WorkIndex from '@/components/work/WorkIndex';
import ContactClose from '@/components/home/ContactClose';
import MotionProvider from '@/components/motion/MotionProvider';

const DISCOVERY = `mailto:${CONTACT.email}?subject=Discovery%20call`;

// A case study's tag is "Sector · Platform" in every locale; the page shows
// the two as separate labels.
const split = (tag) => {
  const [sector, ...rest] = tag.split(' · ');
  return { sector, platform: rest.join(' · ') };
};

// The deck shows one line per project; without the English home copy that is
// the first sentence of the study's summary.
// Titles read "Name: what it is"; the index shows the name.
const shortName = (title) => title.split(/\s*:\s*/)[0];

const firstSentence = (text) => text.match(/^[^.!?؟]+[.!?؟]/)?.[0] ?? text;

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
  // The English home page owns short names and lines for the deck and list;
  // French and Arabic read the translated case study fields until Task 13
  // writes their own home copy.
  const home = locale === 'en' ? en.homePage.work : null;

  const deck = DECK_ORDER.map((slug) => {
    const c = studies.find((x) => x.slug === slug);
    const copy = home?.items[slug];
    const tag = split(c.tag);
    const names = DECK_SHOTS[slug];
    return {
      slug,
      name: copy?.name ?? shortName(c.title),
      line: copy?.line ?? firstSentence(c.summary),
      sector: copy?.sector ?? tag.sector,
      platform: copy?.platform ?? tag.platform,
      href: `/${locale}/work/${slug}`,
      readLabel: copy ? fill(home.read, { name: copy.name }) : `${dict.services.readCase}: ${c.title}`,
      shots: names.map((n, i) => ({ ...shotByName(slug, n), alt: copy?.alts[i] ?? c.title })),
      phones: (copy?.platform ?? c.category) === 'Mobile' || c.category === 'Mobile',
    };
  });

  const rest = studies.filter((c) => !DECK_ORDER.includes(c.slug));
  const more = [
    ...rest.map((c) => {
      const copy = home?.moreItems[c.slug];
      const tag = split(c.tag);
      return { name: copy?.name ?? shortName(c.title), sector: copy?.sector ?? tag.sector, platform: copy?.platform ?? tag.platform, href: `/${locale}/work/${c.slug}` };
    }),
    ...EXTRA_PROJECTS.map((x) => {
      const copy = home?.moreItems[x.slug];
      return { name: copy?.name ?? 'THODZ Social', sector: copy?.sector ?? '', platform: copy?.platform ?? x.category, href: x.href };
    }),
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, cs.breadcrumbHome, [{ name: cs.breadcrumbWork, path: '/work' }])} />
      <WorkIndex title={t.headTitle} lead={t.headSub} deck={deck} more={more} moreTitle={t.gridHeading} />
      <ContactClose title={dict.services.talkTitle} book={cs.startProject} discoveryHref={DISCOVERY} email={CONTACT.email} />
      <MotionProvider />
    </>
  );
}
