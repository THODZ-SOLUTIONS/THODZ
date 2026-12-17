import '../../../../styles/prose.css';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/lib/i18n';
import { CONTACT, SITE_URL, discoveryHref } from '@/lib/config';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { blogPostingSchema } from '@/lib/schema';
import { getPost, getPublishedPostLocales, getPostParams } from '@/lib/blog';
import JsonLd from '@/components/seo/JsonLd';
import Post from '@/components/blog/Post';
import ContactClose from '@/components/home/ContactClose';
import MotionProvider from '@/components/motion/MotionProvider';

// Exactly the {locale, slug} pairs that exist: a post written in two languages
// builds two pages. Drafts build too (noindex) so they can be reviewed.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostParams();
}


export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const post = getPost(slug, locale);
  if (!post) return {};
  // hreflang names only the languages the post is published in. A draft or a
  // republished post claims just itself: the draft asks not to be indexed, and
  // the republished one defers to its original.
  const published = getPublishedPostLocales(slug);
  return buildMetadata({
    locale,
    path: `/blog/${slug}`,
    title: post.metaTitle,
    description: post.metaDescription,
    shareTitle: post.title,
    shareDescription: post.description,
    type: 'article',
    locales: post.draft || post.canonical ? [locale] : published,
    extra: {
      alternates: {
        types: { 'application/rss+xml': `${SITE_URL}/${locale}/blog/rss.xml` },
        // A republished post defers to its original: its canonical is the
        // original URL and it offers no hreflang alternates of its own.
        ...(post.canonical ? { canonical: post.canonical, languages: undefined } : {}),
      },
      ...(post.draft ? { robots: { index: false, follow: false } } : {}),
    },
  });
}

export default async function BlogPostPage({ params }) {
  const { locale, slug } = await params;
  const post = getPost(slug, locale);
  if (!post) notFound();
  const d = getDictionary(locale);
  const t = d.blog;

  return (
    <>
      <JsonLd data={blogPostingSchema(post, locale)} />
      <JsonLd
        data={breadcrumbSchema(locale, t.breadcrumbHome, [
          { name: t.breadcrumbBlog, path: '/blog' },
          { name: post.title, path: `/blog/${slug}` },
        ])}
      />
      <Post post={post} locale={locale} t={t} backHref={`/${locale}/blog`} />
      <ContactClose title={d.services.talkTitle} book={d.caseStudy.startProject} discoveryHref={discoveryHref(d.contactPage.subject)} email={CONTACT.email} />
      <MotionProvider />
    </>
  );
}
