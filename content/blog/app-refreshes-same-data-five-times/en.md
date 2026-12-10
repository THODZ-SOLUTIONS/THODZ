---
title: 'Why your app reloads the same data five times, and how to make it once'
description: 'The screen opens, a notification arrives, the app comes back to the front, and each one asks for a refresh. Why that wastes data and shows stale screens, and how to turn many signals into one refresh.'
metaTitle: 'Why your app reloads the same data five times'
metaDescription: 'The screen opens, a notification arrives, the app returns to the front, and each asks for a refresh. How to turn many signals into one, without losing any.'
date: 2026-12-10
author: 'Hachem Djefafla'
authorUrl: 'https://hachem-djefafla.netlify.app/'
---

Open the network log of almost any mobile app and watch what happens when the user comes back to it. The profile is requested. Then requested again. Then the inbox, then the profile once more. Five calls in two seconds for data that changed once, or not at all.

Each call has a good reason. The screen opened, so it refreshed. A push notification said something changed, so it refreshed. The app came back to the foreground, so it refreshed. The user pulled down, so it refreshed. Nobody wrote a bug. Several parts of the app each did the right thing, at the same moment.

## What it costs

On a fast connection, duplicate requests look harmless. They are not:

- **Data and battery.** Every duplicate is paid for by the user, and on mobile data in many markets, that is noticed.
- **Server load.** Multiply the duplicates by every user who opens the app after a push campaign, and the backend sees a spike that is mostly the same request.
- **Flicker.** Each refresh can put the screen back into a loading state, so the user watches the same list reload several times.
- **Old data winning.** The worst one. Two refreshes of the same thing run at the same time, and the responses come back in the wrong order. The older answer lands last and overwrites the newer one. The screen now shows stale data, and nothing will fix it until the next refresh.

That last case is why "it's only a few extra requests" is the wrong way to look at it. Running the same refresh several times in parallel is not just wasteful, it is a race.

## The usual fixes, and what they miss

Teams that notice this usually reach for one of two patterns.

**Debouncing.** Wait a short moment after a signal, and only refresh if no other signal arrives. It reduces the number of calls, but it adds a delay to every refresh, including the one the user is waiting for, and it still allows two refreshes to overlap if the first one is slow.

**Sharing the request in flight.** If a refresh of the profile is already running, new requests wait for it and get its result. This removes the duplicates, but it has a subtle hole: **a signal that arrives during the refresh is satisfied by a result that started before it.** If a push says "the profile changed" while a refresh is already halfway through, that refresh may have read the old data. The new signal is absorbed, and the update is lost.

What you actually want sits between the two: collapse everything that is the same, never run the same work twice at once, and never lose a signal that came in late.

## Collapsing signals into one refresh

That is what our open-source package [`invalidation_coordinator`](https://pub.dev/packages/invalidation_coordinator) does. Instead of each part of the app starting its own refresh, each one simply says *what* is out of date, with a key:

```dart
enum Resource { profile, inbox, transactions }

final coordinator = InvalidationCoordinator<Resource>(
  handler: (resources) async {
    if (resources.contains(Resource.profile)) await refreshProfile();
    if (resources.contains(Resource.inbox)) await refreshInbox();
    if (resources.contains(Resource.transactions)) await refreshTransactions();
  },
  onError: (resources, error, stackTrace) {
    reportRefreshFailure(resources, error, stackTrace);
  },
);

// From anywhere: the screen, the push handler, the app lifecycle...
coordinator.invalidate(Resource.profile);
```

The coordinator then follows three rules.

**1. The same key, said several times, is one piece of work.** Signals for `profile, profile, inbox, profile` become one batch: `{profile, inbox}`. Five reasons to refresh the profile still mean one refresh of the profile.

**2. Only one batch runs at a time.** There is never a second refresh running alongside the first, so two responses for the same data can never come back in the wrong order. As long as every refresh of that data goes through the coordinator, the race described above cannot happen.

**3. Signals that arrive during a refresh are kept for one more batch.** This is the part that sharing a request in flight gets wrong. If `profile` and `transactions` are invalidated while `{profile, inbox}` is running, they are not absorbed into the batch that already started. They form the next batch, which runs as soon as the current one finishes:

```text
running:   {profile, inbox}
arrives:   profile, transactions, profile
next:      {profile, transactions}
```

The push that said "the profile changed" mid-refresh gets a refresh that started after it. No update is lost, and still nothing runs twice at once.

## Errors, waiting and shutting down

A few details that make it safe in a real app:

- **Failures are reported, not retried.** A failed batch goes to `onError` with exactly the keys it was working on. The coordinator does not retry on its own, because how often to retry, and when to give up, is a decision for the app. If a new signal for the same key arrived meanwhile, that new work still runs.
- **You can wait for things to settle.** `await coordinator.idle` completes when nothing is pending or running, which is useful in tests and before showing a "you're up to date" state.
- **It shuts down cleanly.** `close()` stops accepting new signals immediately, and finishes everything already accepted, so signing out does not cut a refresh in half.
- **Keys can carry scope.** If several accounts or sessions can exist, include the account in the key, so a signal for one user never triggers a refresh for another.

## When not to use it

It is a deliberately small tool, and its README is clear about where it does not fit. It is not the right choice when:

- every single event must be kept and processed in order, such as messages or analytics events;
- each caller needs its own result back;
- the work must survive the app being closed (that is a job for a persistent queue);
- you need automatic retries, back-off, cancellation or rate limits;
- different keys should refresh in parallel.

It works in memory, in Dart and in Flutter, with no dependencies. It is not an event bus and not a state-management library, and it does not try to replace yours. It only makes sure that when many parts of the app say "this is out of date", the app does the least work needed to be up to date again.

## How to tell if your app needs it

Open the app with a network inspector, and do three things in a row: bring the app back from the background, receive a push, and pull to refresh. Count the requests for the same resource. If you see the same call more than once inside a couple of seconds, or a screen that flickers through its loading state twice, the app has several voices asking for the same refresh, and nothing to coordinate them.

## The short version

- Several parts of an app each asking for a refresh is normal. Running each of those refreshes is the problem.
- It wastes data and battery, makes screens flicker, and can let an older response overwrite a newer one.
- Debouncing adds delay; sharing a request in flight can lose an update that arrived during it.
- Collapse the same keys, run one batch at a time, and keep late signals for the next batch. That is the whole idea behind `invalidation_coordinator`.

*`invalidation_coordinator` is open source on [pub.dev](https://pub.dev/packages/invalidation_coordinator), built by [Hachem Djefafla](https://hachem-djefafla.netlify.app/). If your app makes more requests than its users do, [tell us about it](/en/contact). Related reading: [Finding memory leaks in a Flutter app](/en/blog/flutter-memory-leaks), also by Hachem.*
