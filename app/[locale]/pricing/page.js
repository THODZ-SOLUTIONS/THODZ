import '../../../styles/pages.css';
import { getContent, getDictionary } from '@/lib/i18n';
import { CONTACT, discoveryHref } from '@/lib/config';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { faqSchema } from '@/lib/schema';
import JsonLd from '@/components/seo/JsonLd';
import PageHead from '@/components/pages/PageHead';
import Terms from '@/components/pages/Terms';
import Engage from '@/components/home/Engage';
import Faq from '@/components/home/Faq';
import ContactClose from '@/components/home/ContactClose';
import MotionProvider from '@/components/motion/MotionProvider';


// The FAQ entries about cost, ownership and what happens after launch (see FAQ
// in lib/content.js, selected by `id`: "What does it cost?", "Who owns what you build?", "What
// happens after launch?").
const PRICING_FAQ = ['cost', 'ownership', 'after-launch'];

const copy = (locale) => {
  const d = getDictionary(locale);
  return { t: d.pricingPage, home: d.homePage, d };
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const { t } = copy(locale);
  return buildMetadata({ locale, path: '/pricing', title: t.metaTitle, description: t.metaDescription, shareDescription: t.ogDescription });
}

export default async function PricingPage({ params }) {
  const { locale } = await params;
  const { t, home, d } = copy(locale);
  const content = getContent(locale);
  const faq = PRICING_FAQ.map((id) => content.FAQ.find((f) => f.id === id));

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, d.caseStudy.breadcrumbHome, [{ name: d.nav.pricing, path: '/pricing' }])} />
      <JsonLd data={faqSchema(faq)} />
      <PageHead title={t.title} lead={t.lead} price />
      <Engage t={home.engage} engagements={content.ENGAGEMENTS} />
      <Terms title={t.terms.title} items={t.terms.items} />
      <Faq items={faq} title={t.faqTitle} id="pricing-faq" />
      <ContactClose title={t.contactTitle} book={home.contact.book} discoveryHref={discoveryHref(d.contactPage.subject)} email={CONTACT.email} />
      <MotionProvider />
    </>
  );
}
