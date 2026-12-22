import '../styles/pages.css';
import { headers } from 'next/headers';
import { LOCALES, DEFAULT_LOCALE } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n';
import Shell from '@/components/shell/Shell';

// The 404 for every URL no route matches (and for a case study, post or
// service that does not exist). The root layout is the [locale] segment, so a
// layout plus not-found.js cannot compose it; Next renders this file instead,
// without the layout, so it wraps itself in the same Shell (nav, footer,
// language, theme). Middleware names the language in x-locale from the first
// path segment. Needs experimental.globalNotFound in next.config.mjs.
const localeOf = async () => {
  const asked = (await headers()).get('x-locale');
  return LOCALES.includes(asked) ? asked : DEFAULT_LOCALE;
};

export async function generateMetadata() {
  const t = getDictionary(await localeOf()).notFound;
  return { title: t.title, robots: { index: false, follow: false } };
}

export default async function GlobalNotFound() {
  const locale = await localeOf();
  const t = getDictionary(locale).notFound;
  return (
    <Shell locale={locale} notFound>
      <section className="container nf">
        <h1>{t.title}</h1>
        <p className="lead pg-lead">{t.body}</p>
        <p className="nf__links">
          <a className="btn btn--big" href={`/${locale}`}>{t.home}</a>
          <a href={`/${locale}/work`}>{t.work}</a>
        </p>
      </section>
    </Shell>
  );
}
