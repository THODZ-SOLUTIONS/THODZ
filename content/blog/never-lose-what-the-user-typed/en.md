---
title: 'The user typed it, the app lost it: keeping forms and screens alive in Flutter'
description: 'Switch apps for a minute and the form is empty, the list is back at the top. Why the operating system does this, and how to make a Flutter app put the user back where they were.'
metaTitle: 'Keep Flutter forms alive when the app is killed'
metaDescription: 'A minute in another app and the form is empty, the list back at the top. Why Android and iOS do this, and how to give users back what they typed.'
date: 2026-12-10
author: 'SeifEddine Chebel'
authorUrl: 'https://cseifeddine.tech/'
---

A customer opens a delivery app and starts filling in a long address: building, floor, a landmark for the driver. Halfway through, they switch to their messages to copy the apartment number. When they come back, the form is empty.

Or: they scroll halfway down a product list, open one product, switch to WhatsApp to ask a friend about it, and come back to a list sitting at the very top.

Neither of these is a bug in the usual sense. Nothing crashed, no error was logged, and the app works perfectly on the developer's phone. It is the operating system doing its job, and an app that was never told what to do about it.

## Why the app forgets

Phones have far less memory than the apps people keep open. When the user switches away, your app moves to the background, and both Android and iOS are free to end its process to make room for whatever is in front. This happens more on the phones many of your customers actually use, the ones with less memory, and more when a heavy app such as the camera or a game is opened in between.

When the user comes back, the system starts your app again. To the user it is the same app they left a minute ago, and they expect to find it as it was. To your code it is a fresh start: every controller is new, every text field is empty, every list is at offset zero.

So "keep what the user typed" is not about memory that leaked or a widget that rebuilt. The memory is gone. Whatever you want back has to be written somewhere that survives the process, before the process ends.

## What users lose, and what it costs

| Lost | What the user feels | Where it hurts most |
| --- | --- | --- |
| Text in a form | "I have to type all of that again" | Checkout, sign-up, addresses, support requests, long applications |
| Scroll position | "Where was I?" | Product lists, feeds, search results, chat history |
| Selected tab or page | "Why is it back on the first tab?" | Profiles, dashboards, onboarding steps |
| Expanded sections | "I opened those filters already" | Filter panels, FAQs, settings |

The form is the expensive one. A user who has to retype an address on a slow phone is a user who may simply not finish the order.

## Why most apps never fix it

Flutter has a built-in answer, the restoration framework (`RestorationMixin` and `RestorableProperty`), and it is worth knowing. But doing it by hand for every field and every list means wiring controllers, storage, lifecycle events and timing into each screen. On a real project with forty forms, that work is rarely done, and when it is, it is done inconsistently.

That is the gap SeifEddine Chebel's two open-source packages fill. [`form_draft`](https://pub.dev/packages/form_draft) handles what the user typed, and [`ui_memory`](https://pub.dev/packages/ui_memory) handles where they were. Both wrap the widgets you already use rather than replacing them.

## Keeping what the user typed

With `form_draft`, the form you already have gets a controller with a stable ID, and each field you want to keep gets a key:

```dart
final controller = DraftController(
  id: 'delivery-address',                // stable, unique per form
  store: FileDraftStore(directory),
  maxAge: const Duration(days: 7),
);

DraftForm(
  controller: controller,
  builder: (context) => Column(
    children: [
      DraftTextFormField(
        draftKey: 'street',
        decoration: const InputDecoration(labelText: 'Street'),
      ),
      DraftTextFormField(
        draftKey: 'landmark',
        decoration: const InputDecoration(labelText: 'Landmark for the driver'),
      ),
      DraftTextFormField(
        draftKey: 'card',
        draftable: false,                // never written to disk
      ),
    ],
  ),
);
```

The interesting part is the timing, because that is where hand-written versions go wrong:

- **It saves while the user types, with a short debounce** (500 ms by default), so it does not write to disk on every keystroke.
- **It writes the pending change when the app goes to the background.** That is the last moment you can rely on, and a debounce that has not fired yet would otherwise lose the last few words.
- **It restores before the fields are built**, so the text is simply there when the screen appears, without a flash of empty fields or a cursor that jumps.

And the rules that stop drafts from becoming a problem of their own:

- **Old drafts expire.** A half-filled form from three weeks ago is more confusing than helpful, so `maxAge` deletes it.
- **Drafts from an older version of the form are discarded.** When you change the fields, you bump `schemaVersion`, and a draft written for the old layout is not forced into the new one.
- **The draft is deleted once the form is submitted**, with `controller.discard()`, so a finished order never comes back as a draft.
- **You can ask first.** Set `restoreOnStart: false` and show a "Restore your last draft?" banner instead of restoring silently.

## Putting the user back where they were

`ui_memory` does the same for position. A list remembers its scroll offset, a tab bar its selected tab, a `PageView` its page, an expandable section whether it was open:

```dart
MemoryHost(
  controller: UiMemoryController(id: 'catalogue', store: FileMemoryStore(directory)),
  builder: (context) => RememberedScroll(
    memoryKey: 'product_list',
    builder: (context, controller) => ListView.builder(
      controller: controller,
      itemCount: products.length,
      itemBuilder: (_, i) => ProductTile(products[i]),
    ),
  ),
)
```

The detail that matters here is that the content may have changed while the app was away. If the list is now shorter than the saved offset, the offset is clamped rather than scrolling into empty space. If a tab or page no longer exists, the index is checked against the real bounds. Restoring blindly is how "remember where I was" turns into a blank screen.

## What should never be saved

Both packages store plain JSON in the app's own folder. That is the right choice for convenience data, and the wrong place for anything sensitive. Exclude, every time:

- passwords and one-time codes,
- card numbers and security codes,
- anything you would not want found on a lost phone.

In `form_draft`, that is `draftable: false` on the field. If a form holds personal data you must protect, give the package a secure store instead of the default file store: both packages accept your own storage.

## How to test it yourself

You do not need to wait for a phone to run out of memory. On Android, open the screen, type something, press Home, then end the process from a computer:

```bash
adb shell am kill com.example.yourapp
```

Reopen the app from the recent apps list. This is exactly what the system does in the field, and in a few seconds it tells you which of your forms and lists survive it. Do it once on each important screen, and add the ones that fail to your list.

Both packages were also built to be tested without a phone: neither uses a platform channel, so their tests run on any machine with Flutter, with no emulator.

## The short version

- Android and iOS end background apps to free memory, and your app comes back as a fresh start.
- Anything you want back must be saved before that happens: while the user types, and again when the app goes to the background.
- Restore before the screen is built, expire old drafts, discard drafts from an older form, and delete the draft once the form is sent.
- Never save passwords, codes or card details.
- Test it with `adb shell am kill`, not by waiting for it to happen to a customer.

*`form_draft` and `ui_memory` are open source on pub.dev, built by [SeifEddine Chebel](https://cseifeddine.tech/). If your app loses customers somewhere between "start" and "submit", [tell us about it](/en/contact). Related reading: Hachem Djefafla's [Before you write a line of Flutter](/en/blog/before-you-write-a-line-of-flutter).*
