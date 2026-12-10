---
title: 'Why your push notifications silently stopped arriving on Android 13+ and iOS'
description: 'Your provider says the message was sent. The customer never saw it. Notification permission is now something an app must earn, and most apps ask for it badly.'
metaTitle: 'Why push notifications silently stopped arriving'
metaDescription: 'Your provider says the message was sent; the customer never saw it. How notification permission really works on Android 13+ and iOS, and how to ask well.'
date: 2026-12-08
author: 'Hachem Djefafla'
authorUrl: 'https://hachem-djefafla.netlify.app/'
---

A shop runs a weekend promotion. The marketing team writes the message, the push provider reports it as sent to every device, and nothing happens. No spike in orders, no complaints either. The message simply never appeared on most of the phones it was sent to.

Nothing crashed, and no dashboard turned red. That is what makes this failure expensive: everything upstream of the phone reports success. The provider's job is to deliver the message to the device. Whether the device is allowed to *show* it is a different question, answered by a permission that many apps never properly obtained.

## What changed

For years, Android apps could show notifications by default. Since **Android 13**, showing a notification needs a runtime permission (`POST_NOTIFICATIONS`), the same kind of permission as the camera or location. An app that targets Android 13 or later starts with notifications switched off on a fresh install, until the user says yes.

Google Play requires apps to target recent Android versions to publish updates, so every maintained app is now on this path, whether its team noticed or not. An app that was updated for the store requirement, but never taught to ask for the permission, keeps sending messages that the phone quietly discards.

iOS has always worked this way, with two details that matter:

- The system dialog appears **once**. If the user taps "Don't Allow", the app can never show that dialog again. The only way back is the user opening Settings themselves.
- iOS also offers **provisional** authorization: notifications delivered quietly to the Notification Center, without asking first, so the user can decide later whether they want them on the lock screen.

So on both platforms, permission is something you get one good chance at. Most apps spend it on the first launch, before the user has any reason to say yes.

## Asking at the right moment

The single biggest improvement is not technical. It is asking at a moment when the answer is obviously yes:

- after the customer places an order ("Want to know when it's on its way?"),
- after they book an appointment ("We'll remind you the day before"),
- after they follow a shop or save a search.

Before showing the system dialog, show your own short screen that explains the benefit in one sentence, with two buttons: "Turn on" and "Not now". If the user taps "Not now", **you have not used your one chance**. The system dialog never appeared, so you can ask again later, at a better moment.

That screen sounds like decoration. It is the difference between a user who said "not yet" and a user who can only be reached again through Settings.

## The part that goes wrong in code

Here is where the subtle bugs live. Each of the four below is a case our open-source package [`push_permission_flow`](https://pub.dev/packages/push_permission_flow) exists to handle.

**"Not now" is not "denied".** Many implementations store a single boolean, so a user who postponed the decision is treated exactly like one who refused, and the app never asks again. The app's own deferral and the operating system's answer are two different facts, and they must be stored separately.

**Android cannot always tell you what happened.** On Android 13+, the platform can report a denied-looking status for an app that has *never asked*, and the same status for one the user has *actually refused*. Asking the platform alone cannot separate the two. The only way to know is to remember, durably, whether a request was ever made.

**The app can die mid-request.** The user is looking at the system dialog, switches away, and the operating system closes the app. When it comes back, did the user answer? Code that assumes "no answer means never asked" will show the dialog again, and on Android that second refusal can make the denial permanent.

**The answer can change behind your back.** A user turns notifications off in Settings and comes back to the app, which still believes it is allowed.

The package handles these as a small state machine. It keeps a durable history alongside the live platform status, and it writes "a request is in progress" *before* calling the system. If the app dies in between, the next launch knows the outcome is uncertain and refuses to guess:

```dart
final flow = PushPermissionFlow(
  gateway: myPlatformGateway, // wraps the platform permission API
  ledger: myDurableLedger,    // persists the request history
);

// On start, and every time the app returns from system settings.
final state = await flow.refresh();

if (state == PushPermissionState.notDetermined) {
  // Show your own explanation screen first.
}

// The user tapped "Not now" on that screen: remember it,
// without pretending the operating system said no.
await flow.deferPermission();

// Later, at a moment that makes sense:
final result = await flow.requestPermission();
if (result.allowsPush) {
  // Register the device token with your backend.
}
```

`allowsPush` is true for exactly two states: authorized, and iOS provisional. Anything ambiguous resolves to `unavailable`, the safe answer, rather than to a guess that might trigger a repeated prompt.

## What to check in your own app

You do not need our package to fix this. You need answers to five questions:

| Question | Why it matters |
| --- | --- |
| Do we ask on first launch, or after a moment that earns it? | The first launch is when users say no most often. |
| Do we show our own explanation before the system dialog? | "Not now" there costs nothing; "Don't Allow" in the system dialog costs the channel. |
| Do we store "postponed" separately from "denied"? | Otherwise a postponement silently becomes a permanent no. |
| Do we re-check the status when the app returns to the foreground? | Users change it in Settings, and the app must notice. |
| Do we measure how many users actually have notifications on? | "Sent" in the provider's dashboard is not "seen". |

The last row is the one most teams skip, and the one that tells you whether every promotion you pay for is reaching people. If your opt-in rate is not on a dashboard, you are reporting delivery to the phone, not to the person holding it.

## What the package guarantees

What we wanted from it, and what its tests pin down:

- "Not now" is recorded as the app's decision, never as a refusal, so a postponed user can be asked again.
- A request interrupted by the app closing can never turn into an automatic second prompt. A retry happens only when the user explicitly asks for one.
- An ambiguous Android answer is resolved from the stored history, not guessed.
- Two parts of the app asking at the same moment produce one request, not two dialogs.
- If storage fails, the result is "unavailable" rather than a state the app cannot rely on after a restart.

What stays in your app: the explanation screen, Firebase or whichever provider you use, the device token, and the analytics that tell you your real opt-in rate.

*`push_permission_flow` is open source and published on [pub.dev](https://pub.dev/packages/push_permission_flow). It is independent of Flutter, Firebase and storage, so it fits into an existing app without replacing anything. If your notifications are going quiet, [tell us about your app](/en/contact).*
