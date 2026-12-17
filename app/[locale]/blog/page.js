import '../../../styles/prose.css';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/lib/i18n';
import { SITE_URL } from '@/lib/config';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { getBlogLocales, getPosts } from '@/lib/blog';
import JsonLd from '@/components/seo/JsonLd';
import PostList from '@/components/blog/PostList';

// The index exists only in locales that have a published post. An Arabic page
// listing English titles would put English on an Arabic page, so /ar/blog is
// not built; the Arabic nav points at /en/blog instead.
export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogLocales().map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale).blog;
  return buildMetadata({
    locale,
    path: '/blog',
    title: t.metaTitle,
    description: t.metaDescription,
    shareDescription: t.ogDescription,
    locales: getBlogLocales(),
    extra: { alternates: { types: { 'application/rss+xml': `${SITE_URL}/${locale}/blog/rss.xml` } } },
  });
}

export default async function BlogIndexPage({ params }) {
  const { locale } = await params;
  if (!getBlogLocales().includes(locale)) notFound();
  const d = getDictionary(locale);
  const t = d.blog;
  const posts = getPosts(locale);

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, t.breadcrumbHome, [{ name: t.breadcrumbBlog, path: '/blog' }])} />
      <header className="container bl-head">
        <h1>{t.headTitle}</h1>
        <p className="lead bl-lead">{t.headSub}</p>
        <a className="bl-feed" href={`/${locale}/blog/rss.xml`} type="application/rss+xml">RSS</a>
      </header>
      <section className="container bl-index" aria-label={t.breadcrumbBlog}>
        <PostList locale={locale} posts={posts} t={t} />
      </section>
    </>
  );
}
