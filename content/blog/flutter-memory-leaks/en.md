---
title: 'Finding memory leaks in a Flutter app before your users feel them'
description: 'A leak never crashes on the first screen. It shows up after twenty minutes of real use, on a phone you do not own. Where Flutter apps leak, and how to catch it while you are still building.'
metaTitle: 'Finding memory leaks in a Flutter app'
metaDescription: 'A leak shows up after twenty minutes of real use, on a phone you do not own. Where Flutter apps leak, and how to catch it while you are still building.'
date: 2026-12-10
author: 'Hachem Djefafla'
authorUrl: 'https://hachem-djefafla.netlify.app/'
---

The app passes every test. It opens fast, every screen looks right, and the demo goes well. Then a delivery driver uses it for a full shift, opening an order, going back, opening the next one, a hundred times. By the afternoon, scrolling stutters, the phone is warm, and eventually the app closes on its own.

Nobody can reproduce it at the office, because nobody at the office opens the same screen a hundred times. That is the nature of a memory leak: it is invisible on the first screen and certain by the hundredth.

## What a leak is in a Dart app

Dart manages memory for you. An object is freed when nothing can reach it any more. So a "leak" in Flutter is never memory that was forgotten. It is an object that **should** be unreachable, usually because its screen was closed, but that something still holds on to.

One closed screen that stays in memory is a few kilobytes. But a closed screen holds its widgets' state, its controllers, its images, sometimes its whole list of data. Do that on every visit, and memory only goes up.

## Where Flutter apps leak

Most leaks come from one of a handful of patterns:

| Pattern | What stays alive | The fix |
| --- | --- | --- |
| A controller created in `initState` and never disposed | `AnimationController`, `TextEditingController`, `ScrollController`, `PageController`, with their listeners | `dispose()` every controller you create |
| A stream subscription never cancelled | The listener, and the `State` its callback refers to | Keep the `StreamSubscription` and `cancel()` it in `dispose()` |
| A listener added to something that lives longer than the screen | The screen, held by an app-wide `ChangeNotifier`, service or singleton | `removeListener` in `dispose()` |
| A `Timer` or periodic callback left running | Whatever the callback captures, often the whole `State` | `cancel()` the timer in `dispose()` |
| A cache with no limit | Every item ever loaded, images included | Give it a size limit or an expiry |
| A `BuildContext` or `State` stored in a long-lived object | The entire closed screen | Pass data, not contexts, to services |

The pattern under all of them is the same: **something long-lived holds a reference to something short-lived.** The service outlives the screen, so the screen cannot be freed.

## Why the usual tools are not enough on their own

Flutter's tooling for this is good. The DevTools memory panel shows what is on the heap and what is keeping it there, and Flutter's own `leak_tracker` can flag objects that were not disposed in widget tests.

The gap is in *when* they run. DevTools needs someone to sit with a connected debugger and know where to look. Widget tests check the screens someone wrote tests for, in isolation. Real leaks tend to appear in the journey between screens, during the kind of long session nobody runs while debugging.

## Catching leaks while you use the app

That gap is what our open-source package [`leak_radar_pro`](https://pub.dev/packages/leak_radar_pro) is for. It runs inside the app, in debug and profile builds, and watches while the team simply uses it:

```dart
void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await LeakRadar.init(LeakRadarConfig.standard(
    autoScan: AutoScan(onNavigation: true),  // check after every "back"
  ));
  runApp(const MyApp());
}

MaterialApp(
  navigatorObservers: [LeakRadar.navigatorObserver],
  home: LeakRadar.overlay(child: const HomeScreen()),
);
```

From there, a small badge sits on the screen and shows how many suspects it has found and how serious the worst one is. Tap it to see the findings, long-press it to check right now. A tester going through the app for an hour, which they were going to do anyway, is now also hunting leaks.

It looks in two ways, and the difference matters:

- **Precise tracking.** It watches the usual suspects by name (classes ending in `State`, `Bloc`, `Controller` and similar), and any object you register yourself. When one of them is still alive after several garbage collections, or after you said it was disposed, it is reported. This uses only standard Dart features, so it works everywhere, including on a real phone.
- **Growth over time.** It takes snapshots of how many instances of each class exist, and flags the classes whose count keeps climbing. This needs access to the Dart VM's heap, which is available on desktop and on emulators but not inside an app on a physical phone. So for the full picture, run your leak session on an emulator or as a desktop app.

You can tune what counts as suspicious with simple rules, for example "flag any class ending in `Bloc` that keeps growing", "flag more than three live `Cache` objects", or "ignore anything with `Mock` in its name". For your own long-lived services, you can opt in explicitly:

```dart
class OrderService {
  OrderService() {
    LeakRadar.track(this, tag: 'OrderService');
  }

  void dispose() {
    LeakRadar.markDisposed(this);   // from here on, it must be freed
  }
}
```

And when a finding needs a closer look, it can write a full heap snapshot to a file that opens in the DevTools memory panel, or export its report as Markdown or JSON to attach to a ticket.

## It must cost nothing in production

A leak detector that ships to customers would be a leak of its own. `leak_radar_pro` is switched on only in debug and profile builds. In a release build, every call returns immediately and does nothing, so there are no `if` statements to scatter through the app and no separate build to maintain.

## A routine that catches most of them

You do not need a dedicated leak sprint. A small routine is enough:

1. **Review `dispose()` with the same care as `initState()`.** For every controller, subscription, listener and timer created, the matching line in `dispose()` should be visible in the same pull request.
2. **Keep the detector on during manual testing.** Testers use the app for long sessions anyway. Let that time find leaks too.
3. **Do the "hundred visits" test** on the screens people open most: open, go back, repeat. A screen that leaks will show it within minutes.
4. **Run a session on an emulator or desktop** before each release, so the growth checks can run too.
5. **Look again after big changes** to navigation, state management or caching, where long-lived and short-lived objects meet.

## The short version

- A Flutter leak is an object that should be gone but is still held by something that lives longer.
- Most come from controllers not disposed, subscriptions not cancelled, listeners not removed, timers left running, and caches with no limit.
- DevTools and `leak_tracker` are good, but leaks appear in long sessions across screens, which is exactly when nobody is looking.
- A detector that runs inside the app during normal testing turns every test session into a leak hunt, and switches itself off in release.

*`leak_radar_pro` is open source on [pub.dev](https://pub.dev/packages/leak_radar_pro), built by [Hachem Djefafla](https://hachem-djefafla.netlify.app/). For the decisions to settle before a Flutter project starts, read his [Before you write a line of Flutter](/en/blog/before-you-write-a-line-of-flutter). If your app slows down over a working day, [tell us about it](/en/contact).*
