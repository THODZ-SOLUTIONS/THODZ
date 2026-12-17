# thodz.com

Marketing site for THODZ SOLUTIONS, a full-stack engineering studio in Algiers.

## Stack

- Next.js 16 (App Router), plain JavaScript, ESM (`"type": "module"`).
- Every page is generated at build time (`generateStaticParams` with
  `dynamicParams = false`). There are no API routes and no admin area:
  `/admin` and `/api/contact` answer 404 on purpose (`lib/redirects.js`).
- Hosted on Cloudflare Workers through `@opennextjs/cloudflare`.
- Motion: GSAP with ScrollTrigger and Lenis (`components/motion/MotionProvider.jsx`,
  `components/shell/FooterReveal.jsx`). Every effect is off under
  `prefers-reduced-motion`, and every page reads complete without JavaScript.
- No CSS framework and no icon library. Fonts are self-hosted in `public/fonts/`.

## Scripts

```bash
npm install
npm run dev            # local dev server, http://localhost:3000

npm run build:next     # check:i18n, then next build (writes .next/)
npm test               # unit tests and built-HTML tests: run build:next first
npm run check:i18n     # translation completeness (also runs inside every build)
npm run check:seo      # reads the built HTML: run build:next first
npm run check:redirects -- http://localhost:3000   # every old URL: 200 or one redirect to a 200
npm run check:launch   # the launch items only the user can supply (fails until launch day)

npm run preview        # OpenNext build, then the Worker locally (wrangler, port 8787)
npm run build          # OpenNext build only
```

Many tests read `.next/server/app/*.html`, so `npm test` on a fresh checkout
fails until `npm run build:next` has run. The usual order is:

```bash
npm run build:next && npm test && npm run check:seo
```

## Locales

English, French and Arabic (`/en`, `/fr`, `/ar`), declared in
`lib/i18n/config.js`. Arabic renders right to left in Alexandria; Latin text
uses Satoshi.

- UI strings: `lib/i18n/dictionaries/{en,fr,ar}.js`.
- Content: `lib/content.js` (team, engagements, FAQ, case studies, open source),
  `lib/services.js` (service pages) and `content/blog/` (Markdown posts). English
  is the source of truth.
- French and Arabic content are overlays in `lib/i18n/content/{fr,ar}.js` that
  carry only the translated fields; `lib/i18n/index.js` merges them onto the
  English data so slugs, images and links live in one place.

A missing translation fails the build rather than shipping English under a
French or Arabic URL. `scripts/check-i18n.mjs` checks that every dictionary key
in `en.js` exists in the other dictionaries with the same type, and that every
translatable field of every content entry exists in each overlay (a field
counts as translatable once any locale translates it). It runs first in
`build:next` and in the OpenNext build command (`open-next.config.ts`), so a
gap such as a new English FAQ answer without its French and Arabic versions
stops the deploy and names the missing field.

French and Arabic copy waits for a native review: `docs/copy-review-fr-ar.md`.

## Redirects

All rules live in one pure function, `resolveRequest()` in `lib/redirects.js`;
`middleware.js` only adapts the request to it, and `test/redirects.test.mjs`
covers it. In short: `www` and non-standard ports go to `https://thodz.com`;
`/` and unprefixed paths go to the visitor's locale (cookie, then
`Accept-Language`, then English), with a 307 because the target depends on the
visitor; retired locales (`es`, `de`, `nl`, `ja`, `pt`) go to English, and
retired pages and case studies go to their locale's home or work index, with a
308. Always one hop. `data/old-urls.txt` is the list `check:redirects` replays.

## Design system

The design comes from the Hallmark skill and lives in plain CSS:

| File | What it holds |
| --- | --- |
| `styles/tokens.css` | spacing, type scale, easing, durations, layout, z-index and colour tokens; dark is the default, light under `[data-theme="light"]` |
| `styles/fonts.css` | `@font-face` for Satoshi (Latin) and Alexandria (Arabic) |
| `styles/base.css`, `styles/type.css` | element defaults and text styles |
| `styles/shell.css` | nav, footer, menus, skip link |
| `styles/home.css`, `services.css`, `work.css`, `pages.css`, `prose.css` | page families; each opens with its Hallmark stamp (posture, waivers) |
| `lib/hairline/` | the line-drawing engine behind the hero mark |

The theme is resolved before first paint by an inline script (`lib/theme.js`):
saved choice, else dark. `?theme=light` or `?theme=dark` forces a theme for a
preview without saving it.

## Launch gates

`docs/launch-checklist.md` records the last run of every gate: build, tests,
`check:i18n`, `check:seo`, sloplint on every template in every locale and
theme, the redirects replay against the local Worker, and Lighthouse.

`npm run check:launch` covers what only the user can supply: the six team
photos (`photo` in `lib/content.js`, file in `public/team/`), the
`Reviewed by:` line in `docs/copy-review-fr-ar.md`, and the `yes` answers at
the top of `docs/launch-checklist.md`. It fails until every one is in place.

## SEO

Every page's `<head>` (title, description, canonical, hreflang, share card)
comes from `buildMetadata()` in `lib/seo.js`; structured data from
`lib/schema.js`. `app/sitemap.js` and `app/robots.js` generate the sitemap and
robots file. What lives outside the repo (Cloudflare dashboard, Search
Console, IndexNow) is in `docs/seo.md`.

## Deploying

Cloudflare Workers Builds deploys on every merge to `master`; there is nothing
to run by hand. Its build command is `npx opennextjs-cloudflare build` and its
deploy command `npx opennextjs-cloudflare deploy`.

Two things are load-bearing:

- `open-next.config.ts` uses the static-assets incremental cache. Every page is
  prerendered and OpenNext serves prerendered pages through that cache; the
  default no-op cache turns every page into a 404.
- Deploy with the OpenNext CLI, never plain `wrangler deploy`: only the
  OpenNext command copies the prerendered pages into the Worker's assets.
  `npm run deploy` does the same as Workers Builds if CI is ever stuck.

`wrangler.jsonc` lists the Worker's routes; read its comments before editing it.
Static asset caching is in `public/_headers`, security headers (CSP, HSTS) in
`next.config.mjs`.
