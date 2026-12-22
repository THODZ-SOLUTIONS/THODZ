import '../../../styles/prose.css';
import '../../../styles/pages.css';
import { getDictionary } from '@/lib/i18n';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import Legal from '@/components/pages/Legal';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale).privacy;
  return buildMetadata({ locale, path: '/privacy', title: t.metaTitle, description: t.metaDescription, shareDescription: t.ogDescription });
}

// TODO(legal): replace the generic "THODZ SOLUTIONS, Algeria" wording with the
// registered entity name, registration number, and address once available.
export default async function PrivacyPage({ params }) {
  const { locale } = await params;
  const d = getDictionary(locale);

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, d.caseStudy.breadcrumbHome, [{ name: d.footer.privacy, path: '/privacy' }])} />
      <Legal t={d.privacy} />
    </>
  );
}
