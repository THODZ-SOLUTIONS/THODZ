---
title: 'Trouver les fuites de mémoire d’une application Flutter avant vos utilisateurs'
description: 'Une fuite ne plante jamais au premier écran. Elle apparaît après vingt minutes d’usage réel, sur un téléphone que vous n’avez pas. Où les applications Flutter fuient, et comment le voir pendant le développement.'
metaTitle: 'Trouver les fuites de mémoire en Flutter'
metaDescription: 'Une fuite apparaît après vingt minutes d’usage réel, sur un téléphone que vous n’avez pas. Où fuient les applications Flutter, et comment le voir à temps.'
date: 2026-12-10
author: 'Hachem Djefafla'
authorUrl: 'https://hachem-djefafla.netlify.app/'
---

L’application passe tous les tests. Elle s’ouvre vite, chaque écran est juste, et la démonstration se passe bien. Puis un livreur l’utilise pendant toute une journée : il ouvre une commande, revient en arrière, ouvre la suivante, cent fois. Dans l’après-midi, le défilement saccade, le téléphone chauffe, et l’application finit par se fermer toute seule.

Personne ne peut le reproduire au bureau, parce que personne au bureau n’ouvre le même écran cent fois. C’est la nature d’une fuite de mémoire : invisible au premier écran, certaine au centième.

## Ce qu’est une fuite dans une application Dart

Dart gère la mémoire pour vous. Un objet est libéré quand plus rien ne peut l’atteindre. Une « fuite » en Flutter n’est donc jamais de la mémoire oubliée. C’est un objet qui **devrait** être inaccessible, en général parce que son écran a été fermé, mais que quelque chose retient encore.

Un écran fermé qui reste en mémoire, c’est quelques kilo-octets. Mais un écran fermé retient l’état de ses widgets, ses contrôleurs, ses images, parfois toute sa liste de données. Répétez cela à chaque visite, et la mémoire ne fait que monter.

## Où fuient les applications Flutter

La plupart des fuites viennent d’une poignée de schémas :

| Schéma | Ce qui reste en vie | La correction |
| --- | --- | --- |
| Un contrôleur créé dans `initState` et jamais libéré | `AnimationController`, `TextEditingController`, `ScrollController`, `PageController`, avec leurs écouteurs | `dispose()` pour chaque contrôleur créé |
| Un abonnement à un flux jamais annulé | L’écouteur, et le `State` auquel son rappel fait référence | Garder le `StreamSubscription` et l’annuler (`cancel()`) dans `dispose()` |
| Un écouteur ajouté à un objet qui vit plus longtemps que l’écran | L’écran, retenu par un `ChangeNotifier`, un service ou un singleton global | `removeListener` dans `dispose()` |
| Un `Timer` ou un rappel périodique laissé actif | Tout ce que le rappel capture, souvent le `State` entier | `cancel()` sur le minuteur dans `dispose()` |
| Un cache sans limite | Tout ce qui a été chargé, images comprises | Lui donner une taille maximale ou une expiration |
| Un `BuildContext` ou un `State` stocké dans un objet durable | L’écran fermé tout entier | Passer des données aux services, pas des contextes |

Sous tous ces schémas, la même cause : **quelque chose de durable retient une référence vers quelque chose d’éphémère.** Le service survit à l’écran, et l’écran ne peut donc pas être libéré.

## Pourquoi les outils habituels ne suffisent pas à eux seuls

Les outils de Flutter pour cela sont bons. Le panneau mémoire de DevTools montre ce qui se trouve dans le tas et ce qui l’y retient, et le `leak_tracker` de Flutter peut signaler les objets non libérés dans les tests de widgets.

Le manque tient au *moment* où ils tournent. DevTools demande que quelqu’un reste devant un débogueur connecté et sache où regarder. Les tests de widgets vérifient, isolément, les écrans pour lesquels quelqu’un a écrit des tests. Les vraies fuites apparaissent plutôt dans le parcours d’un écran à l’autre, pendant le genre de longue session que personne ne fait en déboguant.

## Repérer les fuites en utilisant l’application

C’est à ce manque que répond notre paquet open source [`leak_radar_pro`](https://pub.dev/packages/leak_radar_pro). Il tourne dans l’application, en mode debug et profile, et surveille pendant que l’équipe l’utilise simplement :

```dart
void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await LeakRadar.init(LeakRadarConfig.standard(
    autoScan: AutoScan(onNavigation: true),  // vérifier après chaque « retour »
  ));
  runApp(const MyApp());
}

MaterialApp(
  navigatorObservers: [LeakRadar.navigatorObserver],
  home: LeakRadar.overlay(child: const HomeScreen()),
);
```

Dès lors, un petit badge reste à l’écran et indique combien de suspects il a trouvés et la gravité du pire. Un appui ouvre les résultats, un appui long lance une vérification immédiate. Un testeur qui parcourt l’application pendant une heure, ce qu’il allait faire de toute façon, chasse désormais aussi les fuites.

Il cherche de deux façons, et la différence compte :

- **Le suivi précis.** Il surveille les suspects habituels par leur nom (les classes qui finissent par `State`, `Bloc`, `Controller` et semblables), ainsi que tout objet que vous enregistrez vous-même. Quand l’un d’eux est encore en vie après plusieurs passages du ramasse-miettes, ou après que vous l’avez déclaré libéré, il est signalé. Cela n’utilise que des fonctions standard de Dart et fonctionne donc partout, y compris sur un vrai téléphone.
- **La croissance dans le temps.** Il prend des instantanés du nombre d’instances de chaque classe, et signale les classes dont le nombre ne cesse de monter. Cela demande un accès au tas de la machine virtuelle Dart, disponible sur ordinateur et sur émulateur, mais pas dans une application sur un téléphone physique. Pour avoir le tableau complet, faites donc votre session de recherche de fuites sur un émulateur ou en application de bureau.

Vous pouvez régler ce qui est suspect avec des règles simples, par exemple « signaler toute classe finissant par `Bloc` qui ne cesse de croître », « signaler plus de trois objets `Cache` en vie » ou « ignorer tout ce qui contient `Mock` ». Pour vos propres services durables, vous pouvez les inscrire explicitement :

```dart
class OrderService {
  OrderService() {
    LeakRadar.track(this, tag: 'OrderService');
  }

  void dispose() {
    LeakRadar.markDisposed(this);   // à partir d'ici, il doit être libéré
  }
}
```

Et quand un résultat mérite un examen attentif, il peut écrire un instantané complet du tas dans un fichier qui s’ouvre dans le panneau mémoire de DevTools, ou exporter son rapport en Markdown ou en JSON à joindre à un ticket.

## Il ne doit rien coûter en production

Un détecteur de fuites livré aux clients serait une fuite à lui tout seul. `leak_radar_pro` n’est activé qu’en mode debug et profile. Dans une version de production, chaque appel revient immédiatement sans rien faire : pas de conditions à semer dans l’application, pas de version séparée à maintenir.

## Une routine qui en attrape la plupart

Pas besoin d’un sprint dédié aux fuites. Une petite routine suffit :

1. **Relire `dispose()` avec le même soin que `initState()`.** Pour chaque contrôleur, abonnement, écouteur et minuteur créé, la ligne correspondante dans `dispose()` doit apparaître dans la même pull request.
2. **Laisser le détecteur actif pendant les tests manuels.** Les testeurs utilisent déjà l’application pendant de longues sessions. Que ce temps serve aussi à trouver des fuites.
3. **Faire le test des « cent visites »** sur les écrans les plus ouverts : ouvrir, revenir, recommencer. Un écran qui fuit se trahit en quelques minutes.
4. **Faire une session sur émulateur ou sur ordinateur** avant chaque version, pour que les vérifications de croissance tournent aussi.
5. **Revérifier après les gros changements** de navigation, de gestion d’état ou de cache, là où objets durables et éphémères se rencontrent.

## En bref

- Une fuite Flutter, c’est un objet qui devrait avoir disparu mais que retient quelque chose de plus durable.
- La plupart viennent de contrôleurs non libérés, d’abonnements non annulés, d’écouteurs non retirés, de minuteurs laissés actifs et de caches sans limite.
- DevTools et `leak_tracker` sont bons, mais les fuites apparaissent dans les longues sessions d’un écran à l’autre, précisément quand personne ne regarde.
- Un détecteur qui tourne dans l’application pendant les tests habituels fait de chaque session de test une chasse aux fuites, et s’éteint de lui-même en production.

*`leak_radar_pro` est open source sur [pub.dev](https://pub.dev/packages/leak_radar_pro), créé par [Hachem Djefafla](https://hachem-djefafla.netlify.app/). Pour les décisions à prendre avant de lancer un projet Flutter, lisez son article [Before you write a line of Flutter](/en/blog/before-you-write-a-line-of-flutter) (en anglais). Si votre application ralentit au fil de la journée, [parlez-nous-en](/fr/contact).*
