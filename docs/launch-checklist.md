# Launch checklist

Automated gates run locally on 2026-12-17, branch `v5`, nothing pushed or deployed. The first block is the user's; `npm run check:launch` reads it.

## Needs the user

Edit the values below to `yes` when done (exactly `yes`, nothing after it). The analytics line is `yes` once settled either way: Web Analytics on and the privacy item from the review sheet added, or off and its two origins removed from the CSP in `next.config.mjs`. `npm run check:launch` fails until every line here, the six team photos and `Reviewed by:` in `docs/copy-review-fr-ar.md` are in place.

- Satoshi licence confirmed: no
- Contact submissions exported: no
- User sign-off: no
- Cloudflare Web Analytics enabled (privacy text or CSP updated accordingly): no

Also outstanding (checked by `check:launch`):

- Six team photos: Hachem Djefafla, Mehdi Der, Sadek Nadji Guettaf, Abdeslem Merabti, Akram Belhadi, Seifeddine CH (square, 460 px or larger, saved in `public/team/`, then set `photo` in `lib/content.js`).
- French and Arabic copy review: fill in `Reviewed by:` at the top of `docs/copy-review-fr-ar.md`.

Output of `npm run check:launch` on 2026-12-17 (expected to fail):

```
check-launch: 11 item(s) outstanding:
  - team photo not set: Hachem Djefafla
  - team photo not set: Mehdi Der
  - team photo not set: Sadek Nadji Guettaf
  - team photo not set: Abdeslem Merabti
  - team photo not set: Akram Belhadi
  - team photo not set: Seifeddine CH
  - French and Arabic copy not reviewed: docs/copy-review-fr-ar.md needs a "Reviewed by: <name>" line
  - docs/launch-checklist.md: "Satoshi licence confirmed: yes" is not set
  - docs/launch-checklist.md: "Contact submissions exported: yes" is not set
  - docs/launch-checklist.md: "Cloudflare Web Analytics enabled (privacy text or CSP updated accordingly): yes" is not set
  - docs/launch-checklist.md: "User sign-off: yes" is not set
```

## Build and unit gates (2026-12-17)

| Command | Result |
| --- | --- |
| `npm run build:next` | pass, no warnings |
| `npm test` | 159 tests, 159 pass (re-run after the final-review fixes) |
| `npm run check:i18n` | pass: 3 locales, dictionaries and overlays complete |
| `npm run check:seo` | pass: 128 pages checked, 0 problems, 0 skipped (an unbuilt sitemap page is now a failure) |

## Sloplint (2026-12-17)

Command: `node <hallmark>/scripts/sloplint.mjs styles/*.css --url <url> --render`, source CSS passed with the URL so the stamps count. Served by `next start`; light theme is `?theme=light`.

Templates: home, services index, one service (`ai-ml`), work index, a case study with images (`dentidz-dental-booking`), one without (`sahafood`), about, pricing, contact, privacy, 404, plus blog index and one post (`arabic-first-apps-rtl-hijri`) in en and fr. Locales en, fr, ar; dark and light. 74 runs: 11 templates x 3 locales x 2 themes = 66, plus 2 blog templates x 2 locales x 2 themes = 8. (An earlier version of this file said 80; the template list above is the record.)

- FAIL: 0 on all 74 runs. REFLEX: 0 on all 74 runs.
- The 404 is linted through a throwaway pass-through proxy that turns the 404 status into 200, because sloplint refuses a non-200 page ("did not render"). The page body is the real localized 404.
- WARN (all 74 runs, one finding): F15, 4 different column gaps across multi-column sections (64px, 32px, 24px, 40px). Not stamped; it is a source-level note about the shared system, not a gate failure.
- WAIVED (stamped, accepted): 23 (white theme, accent token is the black ink; fires at 14 to 36% of the fold in light only), 44c (compact title block on contact, blog and legal heads), 68 and 81 (team photo slots awaiting photos), 79, 59, 77 (prose pages).
- DISMISSED and ANSWERED: 25, 41, 49, 58, 59, 77, F4, F7, each with its reason in the CSS stamp.
- Final-review re-run (after the fixes): `/en`, `/ar`, `/en/services/web-development`, `/en/contact`, dark, against `next start -p 3100`: 0 FAIL, 0 REFLEX; the same F15 WARN.
- Gate 23 posture: `posture: restrained` is now declared in the stamp header of every site stylesheet (`home`, `services`, `work`, `pages`, `prose`), and gate 23 and gate 44c are each waived once for the whole site. The posture alone did not cover the white theme (the render tier still counts the ink-coloured accent against restrained), so one site-wide `waive 23` stays, in `styles/home.css`. Previously the per-page waivers were rejected as duplicates when all CSS files were passed together.

## Local Worker preview (2026-12-17)

`npx opennextjs-cloudflare build` then `npx opennextjs-cloudflare preview` (same as `npm run preview`), served at http://localhost:8787. Servers stopped afterwards.

| Check | Result |
| --- | --- |
| `node scripts/check-redirects.mjs http://localhost:8787` | 264 passed, 0 failed, 264 total |
| `/admin` | 404 (English 404 page) |
| `/api/contact` | 404 |
| `/fr/admin` | 404, French 404 page ("Page introuvable") |
| `/zz-unknown` | 307 to `/en/zz-unknown`, then 404 English page; with `Accept-Language: fr` goes to `/fr/zz-unknown`, 404 French page |
| `/en/zz-unknown`, `/fr/zz-unknown`, `/ar/zz-unknown` | 404 each, with `lang` and `dir` right (`ar` is `rtl`), localized heading |
| `/` with `Accept-Language: de` | 307 to `/en` |
| `/` with `Accept-Language: fr-FR,fr;q=0.9` | 307 to `/fr` |
| `www.` host behaviour | Not testable locally. Check on the real preview or after deploy: `www.thodz.com` must redirect to the apex in one hop. |

## Lighthouse (2026-12-17)

Lighthouse 13.9.0 via `npx` against the local Worker preview, headless Chrome, mobile profile (default).

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/en` | 99 | 97 | 100 | 100 | 0.9 s | 0.074 | 20 ms |
| `/en/services/ai-ml` | 100 | 100 | 100 | 100 | 1.1 s | 0 | 20 ms |
| `/en/work/dentidz-dental-booking` | 100 | 100 | 100 | 100 | 1.1 s | 0 | 20 ms |
| `/en/blog/arabic-first-apps-rtl-hijri` | 100 | 100 | 100 | 100 | 1.1 s | 0 | 20 ms |

The one finding: on the home page, colour contrast of the manifesto words (`.manifesto__text .w`, 1.54:1). Those words start at opacity 0.18 and light up as the visitor scrolls (`.js .manifesto__text .w`); Lighthouse reads the unlit start state. With reduced motion every word is at full opacity. Review decision for the user: leave as designed, or raise the unlit opacity.

Numbers are from a local preview with no CDN; re-run on the Cloudflare preview URL.

## Lighthouse after the speed fixes (2026-12-21)

Lighthouse 13.9.0, headless Chrome, `next start` on localhost (no CDN), performance category. Before = the previous commit built in a separate worktree; after = this branch. Changes: responsive `srcset` variants (`npm run images`), a capped-height frame for full-page captures in the case study gallery, and GSAP, ScrollTrigger, Lenis and the Hairline mark loaded by dynamic `import()` when the page is idle.

| Page | Profile | Performance before to after | LCP before to after | TBT before to after | CLS before to after |
| --- | --- | --- | --- | --- | --- |
| `/en` | mobile | 99 to 99 | 0.9 s to 0.9 s | 20 ms to 20 ms | 0.074 to 0.074 |
| `/en` | desktop | 100 to 100 | 0.2 s to 0.2 s | 0 to 0 | 0 to 0 |
| `/en/work/sadjia-ceram` | mobile | 88 to 96 | 4.0 s to 2.9 s | 20 ms to 20 ms | 0 to 0 |
| `/en/work/sadjia-ceram` | desktop | 100 to 100 | 0.3 s to 0.3 s | 0 to 0 | 0 to 0 |

On this machine the home page already measured TBT 20 ms before the change, so the 420 ms seen in the earlier run did not reproduce; the deferral removes GSAP, ScrollTrigger and Lenis from the first bundle regardless. The 0.074 CLS on the home page is unchanged and not from this work. Gates after the fixes: `npm test` 175 of 175, `check:i18n` and `check:seo` pass, sloplint on `/en` and `/en/work/sadjia-ceram` 0 FAIL and 0 REFLEX.

## Not done in this task

- The seo-audit plugin code audit and the SearchFit check on home, a service, a case study and a post (plan step 4) were not part of this task's rulings and have not run.
- Unslop on new English copy was done in earlier tasks, not re-run here.
- The user's click-through of the preview in all three languages.
- Pushing `v5` and the Cloudflare preview URL (plan steps 1 and 2): `check:redirects` and the Worker checks above ran on the local preview, not on Cloudflare.
