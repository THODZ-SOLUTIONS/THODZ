---
title: 'Les erreurs de configuration Android et iOS qui cassent les builds Flutter, et une liste pour les repérer'
description: 'Le code Dart est bon. Le build échoue quand même : sur un nouvel ordinateur, après une mise à jour, ou seulement en CI. Le plus souvent, la cause tient en quelques fichiers de configuration. Voici quoi vérifier.'
metaTitle: 'Flutter : ces réglages Android et iOS qui cassent'
metaDescription: 'Le code Dart est bon et le build échoue : nouvel ordinateur, mise à jour, ou seulement en CI. Les réglages Android et iOS à vérifier.'
date: 2026-12-10
author: 'SeifEddine Chebel'
authorUrl: 'https://cseifeddine.tech/'
---

Un nouveau développeur rejoint l’équipe, clone le projet Flutter, le lance, et reçoit un mur de rouge de la part de Gradle. Personne d’autre n’a le problème. Une demi-journée plus tard, la cause s’avère être une ligne dans un fichier qui n’est même pas dans le dépôt.

Ou bien l’application compile depuis un an, Flutter est mis à jour, et soudain le build Android se plaint d’une version du NDK que personne ne se souvient d’avoir choisie. Ou encore tout fonctionne sur chaque ordinateur, et échoue uniquement en CI.

Ces échecs ont un point commun : **le code Dart est bon.** Ce qui casse, c’est la couche du dessous, les fichiers des projets Android et iOS que Flutter génère une fois puis vous laisse. On les ouvre rarement, on les relit rarement, et ils dérivent.

## Pourquoi la couche native casse

Une application Flutter, c’est une application Dart installée dans un vrai projet Android et un vrai projet iOS. Ces projets sont construits par Gradle et par Xcode, avec leurs propres réglages, leurs propres versions d’outils, et leur propre idée de l’endroit où se trouvent les choses sur le disque.

Trois choses rendent cette couche fragile :

- **Certains réglages décrivent une seule machine.** Un fichier qui dit « le SDK Flutter est dans `C:\src\flutter` » est juste sur un ordinateur et faux sur tous les autres.
- **Les outils évoluent.** Flutter, le plugin Android Gradle, Gradle, le NDK et la version minimale d’iOS changent tous leurs exigences avec le temps. Un projet correct à sa création cesse peu à peu de correspondre.
- **Le message d’erreur montre le symptôme.** Gradle signale un symbole introuvable, ou un plugin qui ne s’applique pas. Il dit rarement « votre wrapper est trop ancien ».

## Les erreurs qui reviennent sans cesse

L’essentiel de ce qui suit vient directement de problèmes que les développeurs Flutter signalent encore et encore dans le suivi des problèmes de Flutter.

### Android

| Ce qu’il faut vérifier | Ce qui se passe sinon |
| --- | --- |
| `android/local.properties` existe, et les chemins du SDK Flutter et du SDK Android qu’il contient existent **sur cette machine** | Gradle ne trouve pas Flutter du tout. Classique après un clonage, ou quand le fichier a été copié depuis un autre ordinateur. Il décrit une seule machine : il ne devrait pas être versionné. |
| Le wrapper Gradle est en version 7.0 ou plus | Les versions récentes du plugin Android Gradle refusent de tourner sur un Gradle ancien. La correction tient en une ligne dans les propriétés du wrapper, mais l’erreur est facile à mal lire. |
| Le plugin Android Gradle est déclaré | Le projet n’a rien pour construire la partie Android. Souvent le résultat d’une mise à jour manuelle laissée à moitié. |
| `android.useAndroidX=true` et `android.enableJetifier=true` dans `gradle.properties` | Les plugins construits sur AndroidX entrent en conflit avec d’anciennes bibliothèques de support, en général au moment où quelqu’un ajoute un nouveau plugin. |
| `minSdkVersion` vaut au moins 21 | Beaucoup de plugins ne prennent plus en charge les anciennes versions d’Android, et le build échoue quand l’un d’eux est ajouté. |
| Le réglage de version du NDK correspond à ce qu’attend le plugin Android Gradle | Des erreurs de version du NDK après le passage du plugin Android Gradle en version 8 ou plus, dans un projet que personne d’autre n’a touché. |
| Un manifeste d’application et un `applicationId` sont présents | L’application ne peut être ni construite ni installée, et l’erreur désigne rarement le fichier manquant. |
| Sous Windows, le projet et le SDK Flutter sont sur le **même disque** | Les builds Android échouent quand le projet est sur `D:` et Flutter sur `C:`. Tout marche pour ceux qui ont un seul disque : difficile à reproduire. |

### iOS

| Ce qu’il faut vérifier | Ce qui se passe sinon |
| --- | --- |
| `ios/Podfile` existe et fixe `platform :ios` à 12.0 ou plus | CocoaPods choisit une cible ancienne, ou un plugin refuse de s’installer parce qu’il exige une version d’iOS plus récente. |
| `ios/Runner.xcodeproj/project.pbxproj` existe | Xcode n’a aucun projet à construire. Le plus souvent un fichier perdu dans une fusion ou un mauvais `.gitignore`. |
| `ios/Runner/Info.plist` existe | L’application n’a ni réglages de bundle ni textes d’autorisation, et le build échoue. |

Un autre classique : dans Android Studio, ouvrir uniquement le dossier `android` au lieu du projet Flutter, et obtenir un écran rempli de symboles `io.flutter.plugin` introuvables. Le projet va bien ; l’IDE ne sait simplement pas où se trouve Flutter.

Aucune de ces erreurs n’est difficile à corriger une fois qu’on sait que c’est la cause. Ce qui coûte cher, c’est l’heure passée à le découvrir.

## Vérifier en quelques secondes, pas en quelques heures

SeifEddine Chebel a créé [`flutter_mobile_doctor`](https://pub.dev/packages/flutter_mobile_doctor) pour rendre cette heure inutile. C’est un petit outil en ligne de commande, écrit en Dart pur, qui lit les fichiers Android et iOS du projet, vérifie tout ce qui figure dans les tableaux ci-dessus, et vous dit ce qui ne va pas, pourquoi c’est important, et comment le corriger.

```bash
dart pub global activate flutter_mobile_doctor
```

```bash
flutter_mobile_doctor
```

Lancez-le à la racine d’un projet Flutter, ou indiquez-lui un projet avec `--path ../my_app`. Il ne modifie jamais vos fichiers, ne contient pas de code natif et ne fait aucun appel réseau : il lit et il rapporte, c’est tout.

Deux options le rendent utile au-delà d’un ordinateur portable :

- **`--brief`** masque les explications et garde une ligne par problème, pour ceux qui connaissent déjà les corrections.
- **`--json`** produit une sortie lisible par une machine, pour les scripts et les tableaux de bord.

## Le mettre dans la CI

Une vérification qui ne tourne que lorsque quelqu’un y pense attrape les problèmes trop tard. Les codes de sortie de l’outil sont faits pour la CI : `0` quand il n’y a aucune erreur (des avertissements peuvent rester), `1` quand au moins une erreur est trouvée, et `2` pour une ligne de commande invalide. Une seule étape suffit donc à faire échouer le pipeline avant Gradle ou Xcode :

```bash
flutter_mobile_doctor --brief --path ./app
```

L’échec arrive alors avec une phrase qui nomme le fichier et la correction, au lieu d’une pile d’appels Gradle.

## Quand le lancer

- **Après avoir cloné** un projet sur une nouvelle machine, avant le premier build.
- **Après une mise à jour** de Flutter, du plugin Android Gradle ou de Xcode.
- **En reprenant** une application existante d’une autre équipe, dans le cadre du premier examen.
- **À chaque passage de la CI**, pour que la dérive soit repérée dans la pull request qui l’a causée.

## Ce qu’il ne remplace pas

Il vérifie des fichiers de configuration, pas tout votre environnement. Il n’installe pas de SDK, ne signe pas votre application et ne vérifie pas que votre version de Xcode prend en charge le dernier iOS. `flutter doctor` vérifie toujours les outils installés sur la machine ; celui-ci vérifie le projet lui-même. Ils répondent à des questions différentes, et le plus utile est de lancer les deux.

## En bref

- Beaucoup de builds Flutter ratés n’ont rien à voir avec Dart. Ils viennent des fichiers des projets Android et iOS en dessous.
- Les suspects habituels : des chemins propres à une machine, un wrapper Gradle ancien, des options AndroidX manquantes, un `minSdkVersion` trop bas, un NDK qui ne correspond pas, un projet et un SDK sur deux disques différents sous Windows, et une cible iOS absente ou ancienne dans le Podfile.
- `flutter_mobile_doctor` les vérifie tous en quelques secondes, explique chaque problème, et peut faire échouer un build de CI avant Gradle ou Xcode.
- Lancez-le après un clonage, après une mise à jour, en reprenant un projet, et à chaque pull request.

*`flutter_mobile_doctor` est open source sur [pub.dev](https://pub.dev/packages/flutter_mobile_doctor), créé par [SeifEddine Chebel](https://cseifeddine.tech/). Si vous avez repris une application Flutter qui refuse de compiler, [parlez-nous-en](/fr/contact). À lire aussi : [L’utilisateur l’a saisi, l’application l’a perdu](/fr/blog/never-lose-what-the-user-typed), du même auteur.*
