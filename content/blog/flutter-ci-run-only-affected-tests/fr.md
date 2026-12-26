---
title: 'Votre CI Flutter lance tous les tests à chaque pull request. Ce n’est pas obligatoire.'
description: 'Une pull request qui touche une seule fonctionnalité ne devrait pas attendre toute la suite. Comment archlens lit le graphe d’imports d’une application Flutter pour ne lancer que les tests concernés, et quand il refuse de deviner.'
metaTitle: 'Lancer seulement les tests concernés en CI Flutter'
metaDescription: 'Une pull request qui touche une fonctionnalité ne devrait pas attendre toute la suite. archlens choisit les tests qu’un changement Flutter peut atteindre.'
date: 2026-12-26
author: 'Hachem Djefafla'
authorUrl: 'https://hachem-djefafla.netlify.app/'
---

Un développeur corrige un libellé sur l’écran de connexion. La pull request modifie deux fichiers. La CI démarre et lance tous les tests du dépôt : le paiement, les réglages, la synchronisation hors ligne, la carte. Vingt minutes plus tard, tout est vert, et la personne qui relit est déjà passée à autre chose.

Dans une jeune application Flutter, cela ne compte pas : la suite prend une minute. Mais chaque fonctionnalité ajoute des tests, et la suite ne fait que grossir. Au bout d’un an, chaque pull request paie pour toute l’application, même quand elle n’en touche qu’un coin.

## La plupart de ces tests ne pouvaient pas échouer

Un test ne peut échouer à cause d’un changement que s’il dépend du code modifié. En Dart, cette dépendance est écrite noir sur blanc : un test importe le fichier qu’il teste, ce fichier en importe d’autres, et ainsi de suite. Si aucune chaîne de directives `import`, `export` ou `part` ne relie un test au fichier modifié, le changement ne peut pas l’atteindre.

L’information nécessaire pour sauter des tests sans risque est donc déjà dans le dépôt. Personne ne la lit, parce que la lire à la main à chaque pull request n’est pas réaliste.

C’est ce que fait [archlens](https://pub.dev/packages/archlens). C’est un outil open source en ligne de commande pour les projets Flutter : il lit les imports, les exports et les fichiers `part` de votre application, construit un graphe de dépendances et, sur une pull request, ne sélectionne que les tests qui atteignent les fichiers modifiés.

## Comment la sélection fonctionne

archlens procède en trois étapes.

1. **Trouver ce qui a changé.** Il demande à git les fichiers modifiés entre votre branche et sa base commune avec la branche cible, `origin/main` par défaut. En local, il inclut aussi les fichiers indexés, non indexés et non suivis, pour vérifier votre travail avant de le committer.
2. **Construire le graphe.** Chaque fichier Dart de `lib/`, `bin/` et `test/` devient un nœud, et chaque `import`, `export` et `part` devient une arête. Un import relatif et un import `package:` du même fichier mènent au même nœud, et chaque branche d’un import conditionnel compte comme une dépendance.
3. **Le parcourir à l’envers.** À partir des fichiers modifiés, archlens remonte les arêtes vers tout ce qui en dépend, directement ou à travers les barrels, les fichiers `part` et les helpers de test. Chaque fichier `*_test.dart` atteint est sélectionné.

Les fichiers générés suivent la même règle. Un fichier `.g.dart` ou `.freezed.dart` est rattaché à sa source par une arête `part` : un changement dans un modèle atteint le code qui utilise sa partie générée, et rien d’autre.

Le résultat est une liste de fichiers de test, prête à passer à `flutter test` :

```sh
dart run archlens:impact --output impacted.txt
xargs flutter test < impacted.txt
```

Sur l’application de démonstration du dépôt, un changement dans le repository d’authentification sélectionne 4 tests sur 9.

## Quand il refuse de deviner

Un outil qui saute un test qui aurait dû tourner est pire que pas d’outil du tout. On ne fait plus confiance à un build vert, et le temps gagné part dans le débogage en production.

archlens préfère donc lancer trop de tests plutôt que d’en manquer un. Au lieu d’une liste, il affiche `ALL`, avec la raison, chaque fois que le graphe d’imports ne peut pas tout dire :

| Ce qui a changé | Pourquoi tout est lancé |
| --- | --- |
| `pubspec.yaml`, `pubspec.lock`, `analysis_options.yaml`, `build.yaml`, `l10n.yaml`, `dart_test.yaml` | Une nouvelle version de package ou un réglage de build peut toucher n’importe quel fichier |
| Un fichier non Dart dans `lib/`, `assets/` ou `test/` | Images, traductions ARB, fichiers golden et fixtures JSON sont lus à l’exécution, pas importés |
| Un fichier hors du dossier du projet | Un autre package dans un monorepo |
| Un fichier Dart avec des erreurs de syntaxe | Ses imports sont peut-être incomplets |
| Plus de 60 % des tests sont sélectionnés de toute façon | À ce stade, la suite complète est la réponse honnête (le seuil est réglable) |

## Un résumé lisible pour la relecture

Sauter des tests n’aide que si la personne qui relit voit pourquoi. Avec `--format md`, archlens écrit un résumé pour la pull request : les fichiers modifiés et leur nature (bibliothèque, test, généré), des étiquettes comme widget, contrôleur d’état, repository ou service, les fonctionnalités concernées, et des listes repliables des fichiers touchés et des tests sélectionnés. Quand il se rabat sur la suite complète, le résumé dit pourquoi.

Les fonctionnalités sont les dossiers de `lib/features/` : le résumé parle donc le langage de votre application, « ce changement touche auth et profile », pas une liste de quarante chemins.

Le résumé commence par un marqueur caché, pour qu’une action de commentaire épinglé mette à jour un seul commentaire sur la pull request au lieu d’en ajouter un à chaque push. Il existe aussi un format `json`, versionné, pour tout ce que vous voudriez construire par-dessus.

## Pensé pour tourner à chaque push

Sur une grosse application, analyser tous les fichiers à chaque exécution coûterait le temps que l’outil doit faire gagner. archlens garde un cache des résultats dans `.archlens/graph.json` et n’analyse à nouveau que les fichiers dont le contenu a changé. Les entrées sont vérifiées par empreinte du contenu : un cache périmé peut ralentir une exécution, jamais la fausser.

Le dépôt fournit des pipelines prêts à copier pour GitHub Actions et GitLab CI. Les deux sélectionnent les tests sur les pull requests et lancent la suite complète sur la branche principale. Les deux ont besoin de tout l’historique git (`fetch-depth: 0` ou `GIT_DEPTH: 0`) pour trouver la base commune. Sur un clone superficiel, archlens s’arrête avec le code de sortie `3` et le dit, au lieu de deviner.

## Tester l’outil qui choisit les tests

Avant la publication, Hachem a testé archlens sur une application Flutter en la cassant volontairement de quatre façons différentes. À chaque fois, tous les tests qui échouaient dans la suite complète faisaient partie de la sélection d’archlens.

## Ce qu’il ne voit pas encore

Un graphe d’imports ne connaît que les imports. La version 0.1 est claire sur ses limites :

- **Les dépendances qui contournent les imports ne sont pas vues.** La réflexion, une route enregistrée par son nom en chaîne de caractères, ou un service locator qui résout un type que le test n’importe jamais. En pratique, le code qui enregistre un type l’importe en général, donc l’arête existe quand même, mais pas toujours.
- **Les platform channels ne sont pas détectés.** Un appel vers le code natif n’apparaît pas comme un import Dart.
- **`integration_test/` n’est pas analysé.** Les tests d’intégration doivent tourner à leur propre rythme.
- **Les barrels élargissent la sélection.** Un test qui importe `lib/core/core.dart` dépend de tout ce que ce barrel exporte. La sélection reste juste, mais plus large que nécessaire.

Les barrels, et l’affichage de la chaîne de dépendances derrière chaque test sélectionné pour que la relecture n’ait pas à croire la sélection sur parole, sont les prochaines étapes.

## L’essayer

archlens demande Dart 3.13 ou plus récent et `git` dans le `PATH`. Depuis le dossier de votre application :

```sh
flutter pub add --dev archlens

# Quels tests ma branche touche-t-elle ?
dart run archlens:impact

# Le résumé de pull request
dart run archlens:impact --format md
```

## En bref

- La plupart des tests d’une suite Flutter ne peuvent pas échouer à cause d’une pull request donnée, et le graphe d’imports dit lesquels.
- archlens construit ce graphe et ne sélectionne que les tests qui atteignent les fichiers modifiés.
- Quand le graphe n’est pas fiable, après un changement de `pubspec.yaml` ou d’un asset par exemple, il lance tout et dit pourquoi.
- Un résumé de pull request montre ce que le changement touche et pourquoi ces tests ont été choisis.

*archlens est open source sur [pub.dev](https://pub.dev/packages/archlens) et [GitHub](https://github.com/hachem-djefafla/archlens-), créé par [Hachem Djefafla](https://hachem-djefafla.netlify.app/) et publié par THODZ. Les retours et contributions sont les bienvenus. Pour un autre de ses outils, lisez [Trouver les fuites de mémoire d’une application Flutter](/fr/blog/flutter-memory-leaks). Si votre CI est devenue l’étape la plus lente de vos mises en production, [parlez-nous-en](/fr/contact).*
