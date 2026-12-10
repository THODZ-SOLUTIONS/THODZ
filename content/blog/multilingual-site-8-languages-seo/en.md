---
title: 'A website in 8 languages, Arabic included: hreflang, right-to-left, and the checks that run before every release'
description: 'Translating the words is the visible part. Telling search engines which page is which language, and catching the mistakes nobody sees, is the rest. What we learnt building thodz.com in 8 languages.'
metaTitle: 'A website in 8 languages: hreflang, RTL and SEO'
metaDescription: 'Translating the words is the visible part. Telling Google which page is which language, and catching what nobody sees, is the rest.'
date: 2026-12-10
author: 'Hatem Telli'
authorUrl: 'https://portfolio-khaki-eta-eqr8dhxgsg.vercel.app/en'
---

thodz.com is published in eight languages: English, French, Arabic, Spanish, German, Dutch, Japanese and Portuguese. Arabic reads right to left, Japanese needs different fonts and spacing, and every page has to tell search engines which language it is in and where its translations are.

The translations were the visible work. Most of the bugs were invisible. A page looked perfect in the browser and told Google something completely different in its `<head>`. Nothing failed, nothing warned, and the only symptom was pages slowly disappearing from search results.

This post is about that invisible part: the decisions that matter for a multilingual site, the mistakes we made, and the checks that now stop them from coming back.

## One URL per language, and one rule for picking it

Every page lives under its language: `/en/about`, `/fr/about`, `/ar/about`. There is no page without a language in its address.

A visitor who arrives at plain `thodz.com` is redirected to their language, in this order: the language they chose themselves earlier in the language switcher, then the language their browser asks for, then English. A choice the visitor made always beats a guess.

Two reasons for this structure. Every language version has its own address that can be shared, bookmarked and indexed. And search engines see eight distinct pages, rather than one address whose content changes depending on who asks, which they handle badly.

## hreflang: telling search engines the pages are translations

Eight versions of the same page look, to a search engine, like eight pages saying the same thing. The `hreflang` tags in each page's `<head>` say otherwise: "this is the French version, and here are the English, Arabic and German ones". Done right, Google shows each visitor the version in their language, and the versions support each other instead of competing.

Three rules we learnt to respect:

- **Each page points to itself as the main version (its canonical).** This is the mistake we actually made. A helper built the list of translations correctly, but set every page's canonical to the English one. So all eight languages told Google "the real page is the English one", and seven of them were, in effect, asking to be dropped from search. Nothing looked wrong in the browser. Search Console reported pages as "alternate page with proper canonical tag", and only reading the `<head>` of a French page showed why.
- **The fallback (`x-default`) points to a real page.** It names the English page, not the bare domain, because the bare domain is a redirect, not a page.
- **Only list translations that exist.** Some pages, such as our service pages, exist in only three languages so far. Listing the other five would point search engines at pages that are missing.

The sitemap uses the very same function to build its list of translations, so the sitemap and the pages cannot disagree.

## Do not publish English under a translated address

When a translation is not ready, it is tempting to show the English text at `/de/...` for now. We decided not to.

To a search engine, English text at a German address is a near copy of the English page. At best it is ignored. At worst it drags down how the site is judged in that language. So a page that has not been fully translated **does not exist** in that language: no URL, no listing in the sitemap, no translation link pointing to it. Our list of pages waiting for translation is a file in the repository, not English text hiding under a German URL.

The same idea applies inside a page. Our content is written once in English, and each language provides its translations on top. That keeps images and addresses in one place, but it has a trap: a field nobody translated quietly shows the English text. A German case study with one English paragraph looks fine in a quick review, and reads to Google like half a duplicate.

## Right to left, and fonts per language

Arabic flips the whole layout: navigation on the right, text aligned right, arrows pointing the other way. That works automatically when the styles never say "left" or "right", only "start" and "end", and when every Arabic page declares `dir="rtl"`. We covered the details, from mixed-direction text to Arabic numbers and dates, in [Building Arabic-first apps](/en/blog/arabic-first-apps-rtl-hijri).

Fonts are where languages differ most:

- **Arabic gets its own font for everything.** The Latin brand font has no Arabic letters, and letting the browser fill the gaps with a random system font looks broken. On Arabic pages, one font family that covers both Arabic and Latin takes over every role, including code.
- **Letter spacing is turned off for Arabic and Japanese.** Arabic letters connect to each other, and spacing them apart breaks the joins. Japanese characters already fill their space, so extra spacing pulls words apart.
- **Japanese uses the reader's own system fonts.** A complete Japanese web font is several megabytes. Every major system already ships a good one, so the site lists them instead, and keeps the brand font only for Latin words such as names and product terms.
- **Each language preloads only its own font**, so a French visitor never downloads Arabic letters.

Even the title length check knows about languages: a Japanese character takes about twice the width of a Latin one in search results, so it counts double.

## The checks that run before every release

Every mistake above was silent. It passed the build, looked right in the browser, and was only found by reading generated HTML by hand. So each one became a rule that runs automatically, and **the build fails if any of them breaks**.

Before building, a first script checks the translations:

- every text label that exists in English exists in every other language;
- every field that is translated in one language is translated in all the languages that publish that page. The script learns which fields are translatable from the content itself, so a new field added in one language immediately shows which others are missing it.

After building, a second script reads the finished HTML of every page, because what matters is what Google actually receives:

| Check | The mistake it prevents |
| --- | --- |
| The canonical is the page's own URL, in its own language | Seven languages asking to be dropped from search |
| Exactly one `<h1>` | Pages with no clear main heading, or several |
| Title and description fit in a search result, with Japanese characters counted double | Titles cut off in the middle in search results |
| No two pages in the same language share a title or description | Pages competing with each other for the same search |
| Translation links are present, include `x-default`, and include the page itself | Search engines not connecting the versions |
| `<html lang>` matches the language, and Arabic pages are `dir="rtl"` | A page that is Arabic in content but not in its declared direction |
| A translated page's description is not identical to the English one | English quietly leaking into a translated page |

That last rule exists because it happened. Arabic and Japanese pages were showing translated text on screen, but English descriptions in search results, because of the order in which English and translated content were combined. The page was right; the tag was wrong.

## What it adds up to

None of these rules is clever. Each one is a mistake we made once, written down so the build catches it next time. Together, they mean that adding a page in eight languages, or changing how titles are built, can be done without anyone reading HTML by hand, and that the Arabic, Japanese and German sites get the same care as the English one.

## The short version

- One address per language, and a redirect that respects the visitor's own choice first.
- Each page names itself as canonical, lists only translations that exist, and points `x-default` at a real page.
- Never publish English under a translated address. Withhold the page until it is translated.
- Right to left and fonts are per language decisions: Arabic needs its own font and no letter spacing, Japanese is best served by system fonts.
- Turn every silent mistake into a check that fails the build. The browser will not tell you, and Google will not tell you until it is too late.

*thodz.com is built with Next.js and deployed on Cloudflare. If you are taking a product into new languages, Arabic included, [tell us about it](/en/contact). Related reading: [Building Arabic-first apps](/en/blog/arabic-first-apps-rtl-hijri).*
