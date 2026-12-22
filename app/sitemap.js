import { CASE_STUDIES } from '@/lib/content';
import { LOCALES } from '@/lib/i18n/config';
import { buildAlternates } from '@/lib/seo';
import { SERVICE_PAGES, SERVICE_LOCALES } from '@/lib/services';
import { getBlogLocales, getPostSlugs, getPublishedPostLocales, getPost, getPosts } from '@/lib/blog';

// Next generates /sitemap.xml from this. It is driven by data, not by which
// routes exist: every page x locale it lists carries hreflang alternates for
// the locales that page exists in, built by the same function that writes each
// page's <link rel="alternate"> tags, so the two cannot disagree.
//
// No <priority> and no <changefreq>: Google ignores both.
//
// <lastmod> only where the date is true: blog posts (frontmatter `updated` or
// `date`) and the blog index (its newest post). Every other page's copy lives
// in shared data modules, so any edit would move the date on all of them, and
// a lastmod that is wrong for most pages teaches Google to discount the field.
export default function sitemap() {
  const pages = [
    { path: '' },
    { path: '/about' },
    { path: '/pricing' },
    { path: '/contact' },
    { path: '/privacy' },
    { path: '/terms' },
    { path: '/work' },
    ...CASE_STUDIES.map((c) => ({ path: `/work/${c.slug}` })),
  ];

  const servicePages = [
    { path: '/services' },
    ...SERVICE_PAGES.map((s) => ({ path: `/services/${s.slug}` })),
  ];

  const entries = (list, locales) =>
    list.flatMap(({ path, lastModified }) => {
      const { languages } = buildAlternates(path, locales[0], locales);
      return locales.map((locale) => ({
        url: buildAlternates(path, locale, locales).canonical,
        ...(lastModified?.[locale] ? { lastModified: lastModified[locale] } : {}),
        alternates: { languages },
      }));
    });

  const blogLocales = getBlogLocales();
  const blogIndex = {
    path: '/blog',
    lastModified: Object.fromEntries(
      blogLocales.map((l) => {
        const newest = getPosts(l)[0];
        return [l, newest?.updated || newest?.date];
      })
    ),
  };

  // A post's locale set differs per URL. Drafts are excluded, and so is a post
  // republished from another site: a sitemap lists canonical URLs only.
  const postEntries = getPostSlugs().flatMap((slug) => {
    const locales = getPublishedPostLocales(slug).filter((l) => !getPost(slug, l).canonical);
    if (!locales.length) return [];
    const lastModified = Object.fromEntries(
      locales.map((l) => {
        const post = getPost(slug, l);
        return [l, post.updated || post.date];
      })
    );
    return entries([{ path: `/blog/${slug}`, lastModified }], locales);
  });

  return [
    ...entries(pages, LOCALES),
    ...entries(servicePages, SERVICE_LOCALES),
    ...(blogLocales.length ? entries([blogIndex], blogLocales) : []),
    ...postEntries,
  ];
}
