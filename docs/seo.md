# SEO: what lives in code, and what does not

Most of the site's SEO is in the repo. Every page's `<head>` comes from
`buildMetadata()` in `lib/seo.js`: title, description, canonical, hreflang and
the share card are built there from the locales the page exists in (en, fr,
ar), and nowhere else. Structured data comes from `lib/schema.js`.

The rest happens outside the repo: in the Cloudflare dashboard and in Google
Search Console. Those are the last two sections.

## The guards

```bash
npm run check:i18n       # translation completeness; runs before every build
npm run build:next       # check:i18n, then next build
npm run check:seo        # reads the built HTML, after build:next
npm run check:redirects -- http://localhost:8787   # replays data/old-urls.txt
```

`check:i18n` also runs in `open-next.config.ts` (`buildCommand`), so the
Cloudflare build fails on a missing translation instead of shipping English
under a French or Arabic URL.

`scripts/check-seo.mjs` reads the **built HTML**, because what matters is the
tag Google receives after templates and overlays have run. For every page in
the sitemap it asserts:

| Rule | Why it exists |
| --- | --- |
| The page was built | a sitemap URL with no page is a 404 Google is told to crawl |
| Canonical is self-referencing, in the page's locale (a republished post points at its original) | an earlier site hard-coded every canonical to `/en`, and the other locales asked to be dropped from the index without any error |
| Exactly one `h1` | |
| Title and description present and within length | |
| Title and description unique per locale | two pages sharing a title compete for one result |
| `hreflang` includes `x-default` and the page's own locale | |
| `<html lang>` matches the route, `dir="rtl"` on `ar` | |

## Redirects

All rules are in `resolveRequest()` in `lib/redirects.js`, covered by
`test/redirects.test.mjs`; `middleware.js` only adapts the request.

| From | To | Status |
| --- | --- | --- |
| `www.thodz.com/*`, `thodz.com:<port>/*` | `https://thodz.com/*` | 301 by Cloudflare Redirect Rules when they exist, 308 from the Worker otherwise |
| `/` and any unprefixed path | `/{detected locale}/...` | 307 (cookie, then `Accept-Language`, then `en`) |
| `/EN`, `/Fr/work`, any mis-cased locale | the lowercase URL | 308 |
| `/{es,de,nl,ja,pt}/...` (retired locales) | `/en/...` | 308 |
| `/{locale}/hire-full-stack-developers`, `/{locale}/nearshore-development-algeria` | `/{locale}` | 308 |
| `/{locale}/work/{giftili,boonka}` | `/{locale}/work` | 308 |
| `/admin`, `/api/contact` | | 404 |

Every rule resolves in one hop. Locale detection happens only on unprefixed
paths; every `/{locale}/...` URL is served as-is to any client, which is how
Googlebot crawls. The redirect from `/` stays temporary because its target
depends on the visitor; a permanent one would be cached and lock a browser into
one locale.

## Sitemap

`app/sitemap.js` emits `<loc>` and `<xhtml:link>` alternates built by the same
function that writes each page's hreflang tags. No `priority` or `changefreq`
(Google ignores both). `lastmod` only on blog posts and the blog index, from
each post's `updated` or `date`: every other page's copy lives in shared data
files, so any date would be wrong for most of them.

The blog exists only in the locales it has posts in (not Arabic); a post
republished from elsewhere carries a canonical to the original and no hreflang.

## IndexNow

`scripts/indexnow.mjs` submits the live sitemap's URLs to IndexNow (Bing,
Yandex, Seznam, Naver, Yep; not Google). The key is public by design, served at
`/ee85c3817876adbf105445fb5cfcde04.txt` with `noindex` from `public/_headers`.

`.github/workflows/indexnow.yml` runs it after a push to `master` that touches
a page-rendering path, once Cloudflare's "Workers Builds" check on that commit
has passed, so engines are not pointed at the old pages.

```bash
node scripts/indexnow.mjs --dry-run      # what would be sent
node scripts/indexnow.mjs /en/work /fr   # specific paths only
```

To rotate the key: rename the file, update `KEY` in the script and the path in
`public/_headers`, in one commit.

## Caching

Workers Assets answers static files with `max-age=0, must-revalidate` by
default. `public/_headers` overrides it for files the assets layer serves:

| Path | Policy | Why |
| --- | --- | --- |
| `/_next/static/*` | 1 year, `immutable` | content-hashed |
| `/fonts/*` | 1 year, `immutable`, `X-Robots-Tag: noindex` | a font file is finished; noindex keeps fonts out of the index while leaving them crawlable for rendering |
| `/work/*`, `/showcase/*`, `/assets/*`, `/team/*` | 30 days | not content-hashed: re-exporting an image keeps its path |

`_headers` does not apply to responses the Worker writes, so the HTML's security
headers come from `next.config.mjs`; those in turn never reach static assets.
Images are plain `<img>` tags with sized files in `public/`; there is no
`next/image` and no Cloudflare image transformation.

## Not in this repo: Cloudflare dashboard

1. **AI crawl control.** The live `robots.txt` starts with a Cloudflare-managed
   block (Security, Settings, AI crawl control); `app/robots.js` writes only
   what follows it. To appear in AI answers, allow the search crawlers
   (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`,
   `Claude-User`) and block the training ones if you want (`GPTBot`, `CCBot`,
   `Google-Extended`, `ClaudeBot`, `Bytespider`). Googlebot and Bingbot must
   stay fully allowed.
2. **Redirect Rules.** "www to apex" and "apex non-standard ports to 443"
   (`http.host eq "thodz.com" and not cf.edge.server_port in {80 443}`) answer
   with a 301 before the Worker runs. The Worker's own 308 is the fallback.
3. **Fonts noindex.** Now set by `public/_headers`. If a Transform Rule doing
   the same exists in the dashboard, delete it.
4. **Web Analytics.** The CSP allows Cloudflare Web Analytics. Whether it is on
   is a launch item (`docs/launch-checklist.md`): if on, the privacy page must
   say so; if off, remove its origins from the CSP.

## Not in this repo: Google Search Console

1. **Check what is live.** `curl -s https://thodz.com/sitemap.xml | grep -c '<loc>'`
   should match the number of pages `check:seo` checked in the last build.
2. **One Domain property** (`thodz.com`, DNS-verified), not URL-prefix ones;
   delete duplicates.
3. **Submit `sitemap.xml`** under Indexing, Sitemaps, and compare the discovered
   count with step 1 the next day.
4. **Request indexing** for the pages that changed most at relaunch, about ten
   a day: `/fr`, `/ar`, the three `/services` indexes, then a few service and
   case-study pages in each locale. The sitemap and internal links do the rest.
5. **Page indexing.** Under "Why pages aren't indexed", retired URLs should
   appear as redirects, not 404s. "Alternate page with proper canonical tag" is
   expected only for the republished blog post.
6. **Bing Webmaster Tools:** Import from Google Search Console. ChatGPT search
   runs on the Bing index.
