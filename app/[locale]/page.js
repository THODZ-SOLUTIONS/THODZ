import { getContent, getDictionary } from '@/lib/i18n';
import { CONTACT, discoveryHref } from '@/lib/config';
import { DECK_ORDER, DECK_SHOTS, EXTRA_PROJECTS, shotByName } from '@/lib/showcase';
import { buildMetadata } from '@/lib/seo';
import { faqSchema } from '@/lib/schema';
import JsonLd from '@/components/seo/JsonLd';
import Hero from '@/components/home/Hero';
import Expertise from '@/components/home/Expertise';
import WorkDeck from '@/components/home/WorkDeck';
import MoreWork from '@/components/home/MoreWork';
import OpenSource from '@/components/home/OpenSource';
import Statement from '@/components/home/Statement';
import Engage from '@/components/home/Engage';
import TeamCarousel from '@/components/home/TeamCarousel';
import Faq from '@/components/home/Faq';
import ContactClose from '@/components/home/ContactClose';
import MotionProvider from '@/components/motion/MotionProvider';
import { fill } from '@/lib/fill';
import { formatMonth } from '@/lib/blog-format';
import { PUB_POINTS_SNAPSHOT } from '@/lib/content';

const PUB_PUBLISHER = 'https://pub.dev/publishers/thodz.com/packages';

// Each tab, the service page it opens, and the screenshot its panel shows.
const EXPERTISE = [
  { id: 'web', slug: 'web-development', shot: ['thodz-builder', 'desktop-dashboard'] },
  { id: 'desktop', slug: 'desktop-software', shot: ['djalil-location', 'desktop-availability'] },
  { id: 'mobile', slug: 'mobile-app-development', shot: ['expertise', 'mobile-sahafood'] },
  { id: 'cloud', slug: 'devops', shot: ['expertise', 'cloud-devops'] },
  { id: 'security', slug: 'cybersecurity', shot: ['expertise', 'security'] },
  { id: 'ai', slug: 'ai-ml', shot: ['social-publishing', 'desktop-calendar'] },
  { id: 'media', slug: 'ui-ux-design', shot: ['destrukauto', 'desktop-home'] },
];

const homeCopy = (locale) => getDictionary(locale).homePage;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = homeCopy(locale);
  return buildMetadata({ locale, title: t.metaTitle, description: t.metaDescription, absolute: true });
}

export default async function HomePage({ params }) {
  const { locale } = await params;
  const t = homeCopy(locale);
  const content = getContent(locale);
  const discovery = discoveryHref(getDictionary(locale).contactPage.subject);
  // Case study names come from the localized case studies (`name`); the
  // dictionary carries each card's line, sector, platform and alt text.
  const studyBySlug = (slug) => content.CASE_STUDIES.find((c) => c.slug === slug);

  const expertise = EXPERTISE.map((e) => {
    const shot = e.shot ? shotByName(...e.shot) : null;
    return { ...e, ...t.expertise.items[e.id], shot, href: `/${locale}/services/${e.slug}` };
  });

  const deck = DECK_ORDER.map((slug) => {
    const copy = t.work.items[slug];
    const study = studyBySlug(slug);
    const shots = DECK_SHOTS[slug].map((name, i) => ({ ...shotByName(slug, name), alt: copy.alts[i] }));
    return {
      slug,
      name: study.name,
      line: copy.line,
      sector: copy.sector,
      platform: copy.platform,
      href: `/${locale}/work/${slug}`,
      readLabel: fill(t.work.read, { name: study.name }),
      shots,
      phones: study.category === 'Mobile',
    };
  });

  // The other case studies in design order, then the projects with no case study page.
  const known = Object.keys(t.work.moreItems);
  const others = content.CASE_STUDIES.filter((c) => !DECK_ORDER.includes(c.slug));
  const more = [
    ...known.filter((slug) => others.some((c) => c.slug === slug) || EXTRA_PROJECTS.some((x) => x.slug === slug)),
    ...others.map((c) => c.slug).filter((slug) => !known.includes(slug)),
  ].map((slug) => {
    const copy = t.work.moreItems[slug];
    const study = others.find((c) => c.slug === slug);
    const extra = EXTRA_PROJECTS.find((x) => x.slug === slug);
    return {
      name: study?.name ?? copy.name,
      sector: copy?.sector ?? study.tag,
      platform: copy?.platform ?? study.category,
      href: extra ? extra.href : `/${locale}/work/${slug}`,
    };
  });

  return (
    <>
      <JsonLd data={faqSchema(content.FAQ)} />
      <Hero t={t.hero} discoveryHref={discovery} />
      <Expertise title={t.expertise.title} items={expertise} learnMore={t.expertise.learnMore} />
      <section className="work" id="work" aria-labelledby="work-title">
        <WorkDeck studies={deck} id="work-title" title={t.work.title} allHref={`/${locale}/work`} allLabel={t.work.all} />
        <MoreWork title={t.work.more} rows={more} />
      </section>
      <OpenSource
        packages={content.OPEN_SOURCE}
        t={{ ...t.openSource, points: fill(t.openSource.points, { date: formatMonth(PUB_POINTS_SNAPSHOT, locale) }) }}
        publisherHref={PUB_PUBLISHER}
      />
      <Statement label={t.statement.label} text={t.statement.text} />
      <Engage t={t.engage} engagements={content.ENGAGEMENTS} />
      <TeamCarousel team={content.TEAM} t={t.team} />
      <Faq items={content.FAQ} title={t.faq.title} />
      <ContactClose title={t.contact.title} book={t.contact.book} discoveryHref={discovery} email={CONTACT.email} />
      <MotionProvider />
    </>
  );
}
