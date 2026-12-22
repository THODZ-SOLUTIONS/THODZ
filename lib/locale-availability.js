import { getBlogLocales, getPostSlugs, getPublishedPostLocales } from './blog.js';

// Which locales each page with a restricted locale set exists in, by
// locale-less path. Built at render time on the server and handed to the
// language links, so a switch never points at a page that is not built.
export function localeAvailability() {
  const map = { '/blog': getBlogLocales() };
  for (const slug of getPostSlugs()) map[`/blog/${slug}`] = getPublishedPostLocales(slug);
  return map;
}
