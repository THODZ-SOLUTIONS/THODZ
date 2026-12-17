import '../../../styles/prose.css';
import '../../../styles/pages.css';
import { getDictionary } from '@/lib/i18n';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import Legal from '@/components/pages/Legal';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale).terms;
  return buildMetadata({ locale, path: '/terms', title: t.metaTitle, description: t.metaDescription, shareDescription: t.ogDescription });
}

// TODO(legal): replace the generic "THODZ SOLUTIONS, Algeria" wording with the
// registered entity name, registration number, and address once available.
// Terms also need the governing law, and a lawyer should review them before
// they are relied on in a dispute.
export default async function TermsPage({ params }) {
  const { locale } = await params;
  const d = getDictionary(locale);

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, d.caseStudy.breadcrumbHome, [{ name: d.footer.terms, path: '/terms' }])} />
      <Legal t={d.terms} />
    </>
  );
}
