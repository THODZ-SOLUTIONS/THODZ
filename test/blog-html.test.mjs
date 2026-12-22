// Reads the blog as the server built it. Run `npm run build:next` first.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { getPostParams, getPosts, getPost, getPostSlugs, getPostLocales, getPublishedPostLocales, getBlogLocales } from '../lib/blog.js';
import sitemap from '../app/sitemap.js';

const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : '');
const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const blocks = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const textOf = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
const mains = (html) => (html.match(/<main[\s>]/g) || []).length;
const app = '.next/server/app';
const postHtml = (l, s) => read(`${app}/${l}/blog/${s}.html`);
const hreflangs = (html) => [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)"/g)].map((m) => m[1]).sort();

const BLOG_LOCALES = getBlogLocales();

test('every post that exists is built in its locale, and nowhere else', () => {
  const params = getPostParams();
  assert.ok(params.length >= 20);
  for (const { slug, locale } of params) assert.ok(postHtml(locale, slug).length > 0, `${locale}/${slug}`);
  for (const slug of getPostSlugs()) {
    for (const l of ['en', 'fr', 'ar']) {
      if (!getPostLocales(slug).includes(l)) assert.ok(!existsSync(`${app}/${l}/blog/${slug}.html`), `${l}/${slug} must not exist`);
    }
  }
});

test('the blog index exists only where there are posts; /ar/blog is not built or listed', () => {
  assert.deepEqual([...BLOG_LOCALES].sort(), ['en', 'fr']);
  for (const l of BLOG_LOCALES) assert.ok(read(`${app}/${l}/blog.html`).length > 0, l);
  assert.ok(!existsSync(`${app}/ar/blog.html`));
  assert.ok(!existsSync(`${app}/ar/blog/rss.xml.body`));
  const urls = sitemap().map((e) => e.url);
  assert.ok(urls.includes('https://thodz.com/en/blog'));
  assert.ok(urls.includes('https://thodz.com/fr/blog'));
  assert.ok(!urls.some((u) => u.includes('/ar/blog')));
});

test('index: one h1, one main, newest first, each post linked with a time and an author', () => {
  for (const l of BLOG_LOCALES) {
    const html = read(`${app}/${l}/blog.html`);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${l} h1`);
    assert.equal(mains(html), 1, `${l} main`);
    const posts = getPosts(l);
    const order = posts.map((p) => html.indexOf(`href="/${l}/blog/${p.slug}"`));
    assert.ok(order.every((i) => i > 0), `${l} every post linked`);
    assert.deepEqual([...order].sort((a, b) => a - b), order, `${l} newest first`);
    const text = textOf(html);
    for (const p of posts) {
      assert.ok(text.includes(p.title), p.slug);
      assert.ok(text.includes(p.description), `${p.slug} description`);
      assert.ok(html.includes(`dateTime="${p.date}"`), `${p.slug} time`);
    }
    assert.ok(html.includes('type="application/rss+xml"'), 'feed link in head');
    assert.ok(html.includes(`/${l}/blog/rss.xml`));
    const bc = blocks(html).find((b) => b['@type'] === 'BreadcrumbList');
    assert.equal(bc.itemListElement.length, 2);
  }
});

test('post: BlogPosting with datePublished and author, one h1, one main, a time, breadcrumb of three', () => {
  for (const { slug, locale } of getPostParams()) {
    const post = getPost(slug, locale);
    const html = postHtml(locale, slug);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${locale}/${slug} h1`);
    assert.equal(mains(html), 1, `${locale}/${slug} main`);
    const bp = blocks(html).find((b) => b['@type'] === 'BlogPosting');
    assert.ok(bp, `${locale}/${slug} BlogPosting`);
    assert.equal(bp.datePublished, post.date);
    assert.equal(bp.dateModified, post.updated || post.date);
    assert.equal(bp.author.name, post.author);
    assert.ok(html.includes(`dateTime="${post.date}"`));
    assert.ok(textOf(html).includes(post.author));
    const bc = blocks(html).find((b) => b['@type'] === 'BreadcrumbList');
    assert.equal(bc.itemListElement.length, 3);
    assert.ok(html.includes(`href="/${locale}/blog"`), 'back to the index');
    assert.ok(html.includes('mailto:support@thodz.com'), 'contact close');
    assert.ok(html.includes('property="og:type" content="article"'));
  }
});

test('post: code blocks are left to right; the article has the prose class', () => {
  const { slug } = getPostParams().find(({ slug, locale }) => getPost(slug, locale).html.includes('<pre>'));
  const html = postHtml('en', slug);
  assert.ok(/<pre[^>]*dir="ltr"/.test(html), '<pre dir="ltr">');
  assert.ok(html.includes('class="prose'));
});

test('hreflang lists only the locales the post is published in', () => {
  const both = getPostSlugs().find((s) => getPublishedPostLocales(s).length === 2);
  assert.deepEqual(hreflangs(postHtml('fr', both)), ['en', 'fr', 'x-default']);
  assert.deepEqual(hreflangs(read(`${app}/en/blog.html`)), ['en', 'fr', 'x-default']);
});

test('Arabic nav and footer send Blog to /en/blog with hreflang en; en and fr stay local', () => {
  const ar = read(`${app}/ar.html`);
  const links = [...ar.matchAll(/<a [^>]*href="\/en\/blog"[^>]*>/g)].map((m) => m[0]);
  assert.ok(links.length >= 2, 'nav and footer');
  for (const a of links) assert.match(a, /hrefLang="en"/);
  assert.ok(!ar.includes('href="/ar/blog"'));
  assert.ok(read(`${app}/fr.html`).includes('href="/fr/blog"'));
  assert.ok(read(`${app}/en.html`).includes('href="/en/blog"'));
});

// A small well-formedness check: tags balance, entities are the five XML ones.
function parseXml(xml) {
  assert.ok(xml.startsWith('<?xml'), 'declaration');
  const stack = [];
  const items = [];
  const re = /<(\/?)([A-Za-z][\w:.-]*)((?:\s+[\w:.-]+="[^"]*")*)\s*(\/?)>|<\?[\s\S]*?\?>|([^<]+)/g;
  let m;
  while ((m = re.exec(xml))) {
    if (m[5] !== undefined) {
      assert.ok(!/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/i.test(m[5]), `bad entity in ${m[5].slice(0, 40)}`);
      continue;
    }
    if (!m[2]) continue;
    if (m[4]) continue;
    if (m[1]) {
      assert.equal(stack.pop(), m[2], `closing ${m[2]}`);
      if (m[2] === 'item') items.push(1);
    } else stack.push(m[2]);
  }
  assert.equal(stack.length, 0, 'all tags closed');
  return items.length;
}

test('RSS: well-formed, one item per published post in that locale; none for ar', () => {
  for (const l of BLOG_LOCALES) {
    const xml = read(`${app}/${l}/blog/rss.xml.body`);
    assert.ok(xml.length > 0, `${l} feed`);
    assert.equal(parseXml(xml), getPosts(l).length, `${l} items`);
    assert.ok(xml.includes(`<language>${l}</language>`));
    for (const p of getPosts(l)) assert.ok(xml.includes(`<guid isPermaLink="true">https://thodz.com/${l}/blog/${p.slug}</guid>`), p.slug);
  }
});

test('a republished post points at its original and carries no hreflang', () => {
  const html = postHtml('en', 'before-you-write-a-line-of-flutter');
  assert.ok(html.length > 0);
  assert.match(html, /rel="canonical" href="https:\/\/hachem-djefafla\.netlify\.app\//);
  assert.deepEqual(hreflangs(html), []);
  // The BlogPosting agrees with the canonical tag.
  const post = blocks(html).find((b) => b['@type'] === 'BlogPosting');
  const canonical = getPost('before-you-write-a-line-of-flutter', 'en').canonical;
  assert.equal(post.url, canonical);
  assert.equal(post.mainEntityOfPage, canonical);
});
