---
title: 'Building Arabic-first apps: RTL layouts, Hijri dates and mixed text that does not break'
description: 'Translating the strings is the easy tenth of supporting Arabic. The rest is layout direction, phone numbers inside Arabic sentences, digits, calendars and fonts.'
metaTitle: 'Building Arabic-first apps that do not break'
metaDescription: 'Translating strings is the easy part of supporting Arabic. Layout direction, mixed-direction text, digits, Hijri dates and fonts are where apps break.'
date: 2026-12-09
author: 'Hatem Telli'
authorUrl: 'https://portfolio-khaki-eta-eqr8dhxgsg.vercel.app/en'
---

Most apps "support Arabic" the same way: someone translates the strings file, the text appears in Arabic, and the feature is marked done. Then an Arabic speaker opens it. The back arrow points the wrong way, a phone number in the middle of a sentence comes out scrambled, the prices use digits nobody in that country uses, and the font changes halfway through a line.

None of those are translation problems. Translation is the easy tenth of the work. The rest is a handful of decisions that are cheap at the start of a project and expensive at the end, and that is what this post is about. Most of our client work is Arabic-first, including the [car rental desktop app](/en/work/djalil-location) we have written about before, the [logistics dashboard](/en/work/logistics-dashboard) and the [SahaFood](/en/work/sahafood) delivery app, so these are the decisions we now make on day one.

## 1. Mirror the layout, not the content

In a right-to-left language the whole reading flow flips: the navigation moves to the right, text aligns right, and "next" points left. That should happen automatically, and it only does if the layout never mentions left or right in the first place.

- On the web, use **logical properties**: `margin-inline-start` rather than `margin-left`, `text-align: start` rather than `left`, and set `dir="rtl"` on the document. The browser then mirrors everything for you.
- In Flutter, use the **directional** variants: `EdgeInsetsDirectional`, `AlignmentDirectional`, `PositionedDirectional`. A plain `EdgeInsets.only(left: 16)` stays on the left forever.

Then decide what must *not* mirror. Arrows that mean "back" or "next" flip. A play button, a clock, a brand logo, a phone number and a car's plate do not. Neither do code samples or a slider for volume. Make that list explicit, because a global "flip all icons" rule will flip the wrong half of them.

In the rental app, every screen exists in Arabic, French and English, and every one was checked in Arabic with the sidebar on the right. That check found layout bugs that no amount of reading the translation file would have.

## 2. Mixed-direction text is where it really breaks

An Arabic sentence that contains a phone number, a licence plate, an IBAN or a Latin brand name is a sentence with two directions. Unicode has an algorithm for laying that out, and it works well for words. It struggles with **neutral characters**, such as spaces, hyphens, slashes and plus signs, which take the direction of whatever is next to them.

The result is a familiar kind of bug: a plate like `14347-123-07` or a number like `+213 555 12 34 56`, placed inside Arabic text, displays with its groups in the wrong order. Every character is correct, and the value is wrong.

The fix is to **isolate** every value that has its own direction:

- On the web, wrap it in `<bdi>`, or give the element `dir="ltr"`. In plain strings, the Unicode isolate characters (`U+2066` … `U+2069`) do the same.
- In Flutter, give that `Text` an explicit `textDirection: TextDirection.ltr`, or wrap it in a `Directionality`.

Our rental contract is a good stress test: every line mixes Arabic labels with a client's Latin name, a licence number, a phone number and a plate. Each value is isolated, which is why it prints correctly.

A rule that saves a lot of debugging: **isolate at the component, not in the data.** A `PhoneNumber` or `Plate` component that always isolates itself will be right everywhere it is used.

## 3. "Arabic" does not tell you which digits to use

There are two sets of digits in everyday Arabic use: Western digits (`0123456789`) and Arabic-Indic digits (`٠١٢٣٤٥٦٧٨٩`). Which one is expected depends on the country, not the language. Ask the standard formatter, and the same number comes back three ways:

| Locale | `1234.5` formats as |
| --- | --- |
| `ar-SA` (Saudi Arabia), `ar-EG` (Egypt) | ١٬٢٣٤٫٥ |
| `ar-AE` (United Arab Emirates) | 1,234.5 |
| `ar-DZ` (Algeria), `ar-MA`, `ar-TN` | 1.234,5 |

That is from the formatter built into current browsers and Node. An Algerian customer expects Western digits with a comma for decimals, much like French. A Saudi customer usually expects Arabic-Indic digits. An app that formats every number with a plain `ar` will be right in one of those markets and slightly foreign in the others.

So: **format with the full locale, including the country**, store numbers and dates unformatted, and treat the digit style as a setting per market, not a property of the language.

## 4. Dates your customers actually live by

Ramadan promotions, Eid deliveries, appointments arranged around prayer times and holidays: a large part of an Arab audience plans by the **Hijri** calendar, even when the official date is Gregorian. Showing the Hijri date next to the Gregorian one is often the most appreciated detail in a booking or delivery screen.

There is a catch worth knowing before you build it. There is not one Hijri calendar:

- The **tabular** (civil) calendar is pure arithmetic: a fixed 30-year cycle, always the same answer.
- **Umm al-Qura** is Saudi Arabia's official calendar, published in advance.
- Many countries start the religious months by **moon sighting**, announced the evening before.

These can disagree by a day. For display, reminders and tests, a deterministic calendar is the right tool. For the actual first day of Eid, trust the announcement, not the arithmetic.

That is the trade-off our open-source package [`hijri_toolkit`](https://pub.dev/packages/hijri_toolkit), built by [SeifEddine Chebel](https://cseifeddine.tech/), makes explicit. It implements the tabular calendar in pure Dart, with Arabic or English month names and either set of digits:

```dart
import 'package:hijri_toolkit/hijri_toolkit.dart';

final hijri = HijriDate.fromDateTime(DateTime(2023, 7, 18));
// HijriDate(1445-1-1)

final formatter = HijriFormatter(
  pattern: 'EEEE، d MMMM yyyy',
  locale: HijriLocale.ar,
  digits: HijriDigits.arabic,
);
formatter.format(hijri); // الثلاثاء، ١ محرم ١٤٤٥
```

On the web, `Intl.DateTimeFormat` can format Hijri dates directly by adding a calendar to the locale, for example `ar-SA-u-ca-islamic-umalqura`.

## 5. Fonts: Arabic needs its own

A font that "supports Arabic" because the system falls back to another font for the Arabic letters produces lines where the two scripts do not match in size, weight or height. It looks broken even when nothing is.

- **Choose a family designed for Arabic and Latin together**, and bundle it with the app rather than trusting each device's fallback. The rental app ships Readex Pro for exactly this reason.
- **Give Arabic more line height.** Its letters reach further above and below the line than Latin ones, and tight line spacing clips them.
- **Never add letter-spacing to Arabic text.** Arabic letters join to their neighbours. Spacing them apart breaks the joins and makes words harder to read. Design systems that letter-space every heading need an exception for Arabic.

## 6. Test it like a feature, not a translation

Arabic support decays. Someone adds a screen in a hurry, hard-codes a `left`, or adds an English string to one file only. The way to keep it is to make it something the build checks:

- **Key parity.** The rental app fails its build if the Arabic or English file is missing any key that the French one has, across 450+ strings.
- **Every screen in RTL.** Screenshots or golden tests in Arabic, not just the default language.
- **The worst content.** Long Arabic names, mixed-direction values and large font scales together. Hachem Djefafla's post [*Before you write a line of Flutter*](/en/blog/before-you-write-a-line-of-flutter) shows a test harness that runs exactly that matrix and fails the build on any overflow.

## The checklist

| Decision | Do this on day one |
| --- | --- |
| Layout direction | Logical / directional properties only; a written list of what must not mirror |
| Mixed-direction values | Isolate phone numbers, plates, IBANs and Latin names in their components |
| Digits and separators | Format with the country locale; store raw values; digit style per market |
| Calendars | Show Hijri beside Gregorian; deterministic for display, announcements for religious dates |
| Fonts | One family designed for both scripts, bundled; more line height; no letter-spacing on Arabic |
| Regression | Key-parity check in the build; RTL screenshots; a worst-case content test |

None of this costs much at the start of a project. All of it is expensive to retrofit into an app that was built left to right and translated at the end, which is why we treat Arabic as a starting point rather than a language added later.

*Building for an Arabic-speaking market, or adding Arabic to an existing product? [Tell us about it](/en/contact). `hijri_toolkit` is open source on [pub.dev](https://pub.dev/packages/hijri_toolkit).*
