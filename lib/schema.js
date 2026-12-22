import { SITE_URL, CONTACT, SOCIALS } from '@/lib/config';
import { getContent } from '@/lib/i18n/index';
import { ORG_ID, WEBSITE_ID, breadcrumbSchema } from '@/lib/seo';

// JSON-LD builders. Each returns a plain object; components/seo/JsonLd.jsx
// serialises it. The organisation is published once by the layout under
// ORG_ID, and every other node points at it by @id instead of restating it.

export { breadcrumbSchema };

const CONTEXT = 'https://schema.org';
const NAME = 'THODZ SOLUTIONS';
const abs = (path) => (path.startsWith('http') ? path : `${SITE_URL}${path}`);
const orgRef = { '@id': ORG_ID };

const person = (m) => ({
  '@type': 'Person',
  name: m.name,
  jobTitle: m.role,
  ...(m.linkedin ? { sameAs: [m.linkedin] } : {}),
});

export function organizationSchema(locale) {
  return {
    '@context': CONTEXT,
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: NAME,
    alternateName: 'THODZ',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/assets/logo-512.png`,
    email: CONTACT.email,
    telephone: CONTACT.phoneE164,
    foundingDate: '2022',
    address: { '@type': 'PostalAddress', addressLocality: 'Algiers', addressCountry: 'DZ' },
    areaServed: 'Worldwide',
    knowsLanguage: ['en', 'fr', 'ar'],
    priceRange: 'From $200',
    sameAs: SOCIALS.map((s) => s.url),
    // Job titles in the page's language (the team overlay translates roles).
    founder: getContent(locale).TEAM.slice(0, 2).map(person),
    employee: getContent(locale).TEAM.slice(2, 7).map(person),
  };
}

export function websiteSchema() {
  return {
    '@context': CONTEXT,
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: NAME,
    publisher: orgRef,
    inLanguage: ['en', 'fr', 'ar'],
  };
}

export function serviceSchema(service, locale) {
  return {
    '@context': CONTEXT,
    '@type': 'Service',
    name: service.title,
    description: service.metaDescription || service.summary,
    url: `${SITE_URL}/${locale}/services/${service.slug}`,
    inLanguage: locale,
    provider: orgRef,
    areaServed: 'Worldwide',
  };
}

export function caseStudySchema(study, locale) {
  const url = `${SITE_URL}/${locale}/work/${study.slug}`;
  const image = study.images?.[0]?.src;
  return {
    '@context': CONTEXT,
    '@type': 'CreativeWork',
    name: study.title,
    description: study.metaDescription || study.summary,
    url,
    mainEntityOfPage: url,
    inLanguage: locale,
    creator: orgRef,
    publisher: orgRef,
    ...(image ? { image: abs(image) } : {}),
  };
}

export function blogPostingSchema(post, locale) {
  // A republished post points at its original, as its canonical tag does.
  const url = post.canonical || `${SITE_URL}/${locale}/blog/${post.slug}`;
  return {
    '@context': CONTEXT,
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    inLanguage: locale,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: post.authorUrl
      ? { '@type': 'Person', name: post.author, url: post.authorUrl }
      : { '@type': 'Person', name: post.author },
    publisher: orgRef,
  };
}

export function faqSchema(items) {
  return {
    '@context': CONTEXT,
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}
