import '../../../styles/pages.css';
import { getDictionary } from '@/lib/i18n';
import en from '@/lib/i18n/dictionaries/en';
import { CONTACT } from '@/lib/config';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import PageHead from '@/components/pages/PageHead';
import { Icon } from '@/components/shell/SocialIcons';

const DISCOVERY = `mailto:${CONTACT.email}?subject=Discovery%20call`;

// French and Arabic copy for the page body is written in Task 13 (see
// PENDING_TASK13 in scripts/check-i18n.mjs); until then they read the English
// `contactPage` block. The meta strings are translated already.
export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale).contact;
  return buildMetadata({ locale, path: '/contact', title: t.metaTitle, description: t.metaDescription, shareDescription: t.ogDescription });
}

export default async function ContactPage({ params }) {
  const { locale } = await params;
  const d = getDictionary(locale);
  const t = d.contactPage || en.contactPage;

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, d.caseStudy.breadcrumbHome, [{ name: d.footer.contact, path: '/contact' }])} />
      <PageHead title={t.title} lead={t.lead} short />
      <section className="container ct" aria-label={d.footer.contact}>
        <a className="btn btn--big ct__cta" href={DISCOVERY}>{t.emailAction}</a>
        <dl className="ct__list">
          <div className="ct__row">
            <dt>{t.emailLabel}</dt>
            <dd><a href={DISCOVERY}>{CONTACT.email}</a></dd>
          </div>
          <div className="ct__row">
            <dt>{t.callLabel}</dt>
            <dd><a href={`tel:${CONTACT.phoneE164}`} dir="ltr">{CONTACT.phoneDisplay}</a></dd>
          </div>
          <div className="ct__row">
            <dt>{t.whatsappLabel}</dt>
            <dd>
              <a className="ct__wa" href={`https://wa.me/${CONTACT.whatsapp}`} rel="noreferrer" target="_blank">
                <Icon name="whatsapp" size={18} />
                WhatsApp
              </a>
            </dd>
          </div>
          <div className="ct__row">
            <dt>{t.locationLabel}</dt>
            <dd>{t.location}</dd>
          </div>
          <div className="ct__row">
            <dt>{t.replyLabel}</dt>
            <dd>{t.reply}</dd>
          </div>
        </dl>
        <p className="ct__free">{t.free}</p>
      </section>
    </>
  );
}
