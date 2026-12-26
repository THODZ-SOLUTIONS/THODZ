---
title: 'Your Flutter CI runs every test on every pull request. It does not have to.'
description: 'A pull request that touches one feature should not wait for the whole suite. How archlens reads the import graph of a Flutter app and selects only the tests a change can reach, and when it refuses to guess.'
metaTitle: 'Run only the affected tests in Flutter CI'
metaDescription: 'A pull request that touches one feature should not wait for the whole suite. How archlens picks the tests a Flutter change can reach, and when it runs all.'
date: 2026-12-26
author: 'Hachem Djefafla'
authorUrl: 'https://hachem-djefafla.netlify.app/'
---

A developer fixes a label on the login screen. The pull request changes two files. CI starts, and runs every test in the repository: the checkout flow, the settings screen, the offline sync, the map. Twenty minutes later it is green, and the reviewer has moved on to something else.

In a young Flutter app this does not matter. The suite takes a minute. But every feature adds tests, and the suite only grows. A year in, every pull request pays for the whole app, even when it touches one corner of it.

## Most of those tests could not have failed

A test can only fail because of a change if it depends on the changed code. In Dart, that dependency is written down: a test imports the file it tests, that file imports others, and so on. If no chain of `import`, `export` or `part` directives leads from a test to the changed file, the change cannot reach that test.

So the information needed to skip safely is already in the repository. Nobody reads it, because reading it by hand on every pull request is not realistic.

That is what [archlens](https://pub.dev/packages/archlens) does. It is an open-source command-line tool for Flutter projects: it reads the imports, exports and part files of your app, builds a dependency graph, and on a pull request selects only the tests that reach the files you changed.

## How the selection works

archlens works in three steps.

1. **Find what changed.** It asks git for the files changed between your branch and the merge base with the target branch, `origin/main` by default. When you run it locally it also includes staged, unstaged and untracked files, so you can check your work before you commit.
2. **Build the graph.** Every Dart file in `lib/`, `bin/` and `test/` becomes a node, and every `import`, `export` and `part` becomes an edge. A relative import and a `package:` import of the same file point to the same node, and each branch of a conditional import counts as a dependency.
3. **Walk it backwards.** From the changed files, archlens follows the edges in reverse to everything that depends on them, directly or through barrels, part files and test helpers. Every `*_test.dart` file it reaches is selected.

Generated files are covered by the same rule. A `.g.dart` or `.freezed.dart` file is attached to its source through a `part` edge, so a change to a model reaches the code that uses its generated half, and nothing else.

The result is a list of test files, ready to pass to `flutter test`:

```sh
dart run archlens:impact --output impacted.txt
xargs flutter test < impacted.txt
```

On the demo app in the repository, a change to the auth repository selects 4 of the 9 tests.

## When it refuses to guess

A tool that skips a test that should have run is worse than no tool at all. You stop trusting a green build, and the time you saved goes into debugging production.

So archlens prefers running too many tests to missing one. Instead of a list, it prints `ALL`, with the reason, whenever the import graph cannot tell the whole story:

| What changed | Why everything runs |
| --- | --- |
| `pubspec.yaml`, `pubspec.lock`, `analysis_options.yaml`, `build.yaml`, `l10n.yaml`, `dart_test.yaml` | A new package version or build setting can affect any file |
| A non-Dart file under `lib/`, `assets/` or `test/` | Images, ARB translations, golden files and JSON fixtures are read at runtime, not imported |
| A file outside the project folder | Another package in a monorepo |
| A Dart file with syntax errors | Its imports may be incomplete |
| More than 60% of the tests are selected anyway | At that point, the full run is the honest answer (the threshold is configurable) |

## A summary reviewers can read

Skipping tests only helps if the reviewer can see why. With `--format md`, archlens writes a summary for the pull request: the changed files and what kind they are (library, test, generated), tags such as widget, state controller, repository or service, the affected features, and collapsible lists of affected files and selected tests. When it falls back to the full suite, the summary says why.

Features are the folders under `lib/features/`, so the summary reads in the same terms as your app: "this change touches auth and profile", not a list of forty paths.

The summary starts with a hidden marker, so a sticky-comment action updates one comment on the pull request instead of adding a new one on every push. There is also a `json` format, versioned, for anything else you want to build on top.

## Built to run on every push

On a large app, parsing every file on every run would cost the time the tool is meant to save. archlens keeps a cache of parse results in `.archlens/graph.json` and only parses again the files whose content changed. Entries are checked by content hash, so a stale cache can make a run slower, but never wrong.

The repository ships ready-to-copy pipelines for GitHub Actions and GitLab CI. Both select tests on pull requests and run the full suite on the main branch. Both need the full git history (`fetch-depth: 0` or `GIT_DEPTH: 0`) so archlens can find the merge base. On a shallow clone it stops with exit code `3` and says so, instead of guessing.

## Testing the tool that picks the tests

Before publishing, Hachem tested archlens on a Flutter app by breaking it on purpose in four different ways. In every case, each test that failed in the full run was in the selection archlens made.

## What it does not see yet

An import graph only knows about imports. Version 0.1 is clear about its limits:

- **Dependencies that bypass imports are not seen.** Reflection, a route registered by its string name, or a service locator resolving a type the test never imports. In practice the code that registers a type usually imports it, so the edge exists anyway, but not always.
- **Platform channels are not detected.** A call into native code does not show up as a Dart import.
- **`integration_test/` is not analysed.** Integration tests should run on their own schedule.
- **Barrel files widen the selection.** A test that imports `lib/core/core.dart` depends on everything that barrel exports. It stays correct, but it selects more than it needs to.

Barrels and showing the dependency chain behind each selected test, so reviewers do not have to take the selection on trust, are next on the list.

## Try it

archlens needs Dart 3.13 or later and `git` on the `PATH`. From your app's folder:

```sh
flutter pub add --dev archlens

# Which tests does my branch affect?
dart run archlens:impact

# The pull request summary
dart run archlens:impact --format md
```

## The short version

- Most tests in a Flutter suite cannot fail because of a given pull request, and the import graph says which ones.
- archlens builds that graph and selects only the tests that reach the files you changed.
- When the graph cannot be trusted, after a `pubspec.yaml` change or an asset change for example, it runs everything and tells you why.
- A pull request summary shows reviewers what the change touches and why those tests were chosen.

*archlens is open source on [pub.dev](https://pub.dev/packages/archlens) and [GitHub](https://github.com/hachem-djefafla/archlens-), built by [Hachem Djefafla](https://hachem-djefafla.netlify.app/) and published by THODZ. Feedback and contributions are welcome. For another of his tools, read [Finding memory leaks in a Flutter app](/en/blog/flutter-memory-leaks). If your CI has become the slowest part of your release, [tell us about it](/en/contact).*
