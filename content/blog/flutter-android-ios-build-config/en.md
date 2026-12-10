---
title: 'The Android and iOS setup mistakes that break Flutter builds, and a checklist to catch them'
description: 'The Dart code is fine. The build fails anyway, on a new laptop, after an upgrade, or only in CI. Most of the time the cause is a handful of configuration files. Here is what to check.'
metaTitle: 'Android and iOS setup mistakes that break Flutter'
metaDescription: 'The Dart code is fine and the build still fails: on a new laptop, after an upgrade, or only in CI. The Android and iOS settings to check.'
date: 2026-12-10
author: 'SeifEddine Chebel'
authorUrl: 'https://cseifeddine.tech/'
---

A new developer joins the team, clones the Flutter project, runs it, and gets a wall of red from Gradle. Nobody else has the problem. Half a day later, the cause turns out to be one line in a file that is not even in the repository.

Or the app has built for a year, Flutter is upgraded, and suddenly the Android build complains about an NDK version nobody remembers choosing. Or everything works on every laptop, and fails only in CI.

These failures have something in common: **the Dart code is fine.** What breaks is the layer underneath, the Android and iOS project files that Flutter generates once and then leaves to you. They are rarely opened, rarely reviewed, and they drift.

## Why the native layer breaks

A Flutter app is a Dart app sitting inside a real Android project and a real iOS project. Those projects are built by Gradle and by Xcode, with their own settings, their own tool versions, and their own idea of where things live on disk.

Three things make that layer fragile:

- **Some settings describe one machine.** A file that says "the Flutter SDK is at `C:\src\flutter`" is right on one computer and wrong on every other.
- **The tools move on.** Flutter, the Android Gradle plugin, Gradle, the NDK and the minimum iOS version all change their requirements over time. A project that was correct when it was created slowly stops matching.
- **The error message points at the symptom.** Gradle reports an unresolved symbol, or a plugin that fails to apply. It rarely says "your wrapper is too old".

## The mistakes that come up again and again

Most of what follows comes straight from problems Flutter developers keep reporting in the Flutter issue tracker.

### Android

| What to check | What goes wrong if it is not right |
| --- | --- |
| `android/local.properties` exists, and the Flutter SDK and Android SDK paths in it exist **on this machine** | Gradle cannot find Flutter at all. Typical after cloning, or when the file was copied from another computer. It describes one machine, so it should not be committed. |
| The Gradle wrapper is version 7.0 or newer | Recent Android Gradle plugin versions refuse to run on an old Gradle. The fix is one line in the wrapper's properties, but the error is easy to misread. |
| The Android Gradle plugin is declared | The project has nothing to build Android with. Often the result of a half-finished manual upgrade. |
| `android.useAndroidX=true` and `android.enableJetifier=true` in `gradle.properties` | Plugins built on AndroidX clash with older support libraries, usually at the moment someone adds a new plugin. |
| `minSdkVersion` is at least 21 | Many plugins no longer support older Android versions, and the build fails when one of them is added. |
| The NDK version setting matches what the Android Gradle plugin expects | NDK version errors after upgrading the Android Gradle plugin to version 8 or later, in a project nobody else touched. |
| An application manifest and an `applicationId` are present | The app cannot be built or installed, and the error rarely points at the file that is missing. |
| On Windows, the project and the Flutter SDK are on the **same drive** | Android builds fail when the project is on `D:` and Flutter is on `C:`. It works for everyone on one drive, so it is hard to reproduce. |

### iOS

| What to check | What goes wrong if it is not right |
| --- | --- |
| `ios/Podfile` exists and sets `platform :ios` to 12.0 or newer | CocoaPods picks an old target, or a plugin refuses to install because it needs a newer iOS version. |
| `ios/Runner.xcodeproj/project.pbxproj` exists | Xcode has no project to build. Usually a file lost in a merge or a bad `.gitignore`. |
| `ios/Runner/Info.plist` exists | The app has no bundle settings or permission descriptions, and the build fails. |

One more classic: in Android Studio, opening only the `android` folder, rather than the Flutter project, and getting a screen full of unresolved `io.flutter.plugin` symbols. The project is fine; the IDE simply does not know where Flutter is.

None of these is hard to fix once you know it is the cause. The expensive part is the hour spent finding out.

## Checking it in seconds, not hours

SeifEddine Chebel built [`flutter_mobile_doctor`](https://pub.dev/packages/flutter_mobile_doctor) to make that hour unnecessary. It is a small command-line tool, written in pure Dart, that reads the project's Android and iOS files, checks everything in the tables above, and tells you what is wrong, why it matters, and how to fix it.

```bash
dart pub global activate flutter_mobile_doctor
```

```bash
flutter_mobile_doctor
```

Run it at the root of a Flutter project, or point it at one with `--path ../my_app`. It never changes your files, has no native code, and makes no network calls: it only reads and reports.

Two options make it useful beyond a laptop:

- **`--brief`** hides the explanations and keeps one line per problem, for people who already know the fixes.
- **`--json`** produces machine-readable output for scripts and dashboards.

## Put it in CI

A check that only runs when someone remembers to run it catches problems late. The tool's exit codes are made for CI: `0` when there are no errors (warnings may remain), `1` when at least one error is found, and `2` for a wrong command line. So a single step fails the pipeline before Gradle or Xcode does:

```bash
flutter_mobile_doctor --brief --path ./app
```

The failure then arrives with a sentence that names the file and the fix, instead of a Gradle stack trace.

## When to run it

- **After cloning** a project onto a new machine, before the first build.
- **After upgrading** Flutter, the Android Gradle plugin or Xcode.
- **When taking over** an existing app from another team, as part of the first look.
- **In every CI run**, so drift is caught on the pull request that caused it.

## What it does not replace

It checks configuration files, not your whole environment. It does not install SDKs, sign your app, or check that your Xcode version supports the latest iOS. `flutter doctor` still checks the tools installed on the machine; this checks the project itself. They answer different questions, and the most useful setup runs both.

## The short version

- Many failed Flutter builds are not about Dart. They come from the Android and iOS project files underneath.
- The usual suspects: machine-specific paths, an old Gradle wrapper, missing AndroidX flags, a low `minSdkVersion`, an NDK mismatch, the project and SDK on different drives on Windows, and an old or missing iOS Podfile target.
- `flutter_mobile_doctor` checks all of them in seconds, explains each problem, and can fail a CI build before Gradle or Xcode does.
- Run it after cloning, after upgrades, when taking over a project, and on every pull request.

*`flutter_mobile_doctor` is open source on [pub.dev](https://pub.dev/packages/flutter_mobile_doctor), built by [SeifEddine Chebel](https://cseifeddine.tech/). If you have taken over a Flutter app that will not build, [tell us about it](/en/contact). Related reading: [The user typed it, the app lost it](/en/blog/never-lose-what-the-user-typed), also by SeifEddine.*
