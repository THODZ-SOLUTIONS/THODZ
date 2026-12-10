---
title: 'Pourquoi votre application recharge cinq fois les mêmes données, et comment n’en faire qu’une'
description: 'L’écran s’ouvre, une notification arrive, l’application revient au premier plan, et chacun demande une actualisation. Pourquoi cela gaspille des données et affiche des écrans périmés, et comment n’en faire qu’une.'
metaTitle: 'Pourquoi votre application recharge cinq fois'
metaDescription: 'L’écran s’ouvre, une notification arrive, l’application revient, et chacun demande une actualisation. Comment n’en faire qu’une, sans en perdre aucune.'
date: 2026-12-10
author: 'Hachem Djefafla'
authorUrl: 'https://hachem-djefafla.netlify.app/'
---

Ouvrez le journal réseau de presque n’importe quelle application mobile et regardez ce qui se passe quand l’utilisateur y revient. Le profil est demandé. Puis demandé encore. Puis la boîte de réception, puis le profil une fois de plus. Cinq appels en deux secondes pour des données qui ont changé une fois, ou pas du tout.

Chaque appel a une bonne raison. L’écran s’est ouvert, donc il s’est actualisé. Une notification push a annoncé un changement, donc actualisation. L’application est revenue au premier plan, donc actualisation. L’utilisateur a tiré vers le bas, donc actualisation. Personne n’a écrit de bug. Plusieurs parties de l’application ont chacune fait ce qu’il fallait, au même moment.

## Ce que cela coûte

Sur une connexion rapide, les requêtes en double ont l’air inoffensives. Elles ne le sont pas :

- **Données mobiles et batterie.** Chaque doublon est payé par l’utilisateur, et sur les données mobiles de beaucoup de marchés, cela se remarque.
- **Charge du serveur.** Multipliez les doublons par chaque utilisateur qui ouvre l’application après une campagne de notifications, et le backend voit un pic composé surtout de la même requête.
- **Clignotements.** Chaque actualisation peut remettre l’écran en état de chargement : l’utilisateur regarde la même liste se recharger plusieurs fois.
- **Les vieilles données qui gagnent.** Le pire cas. Deux actualisations de la même chose tournent en même temps, et les réponses reviennent dans le mauvais ordre. La réponse la plus ancienne arrive en dernier et écrase la plus récente. L’écran affiche désormais des données périmées, et rien ne les corrigera avant la prochaine actualisation.

Ce dernier cas montre pourquoi « ce n’est que quelques requêtes de plus » est la mauvaise façon de voir les choses. Lancer plusieurs fois en parallèle la même actualisation n’est pas seulement du gaspillage : c’est une situation de concurrence.

## Les corrections habituelles, et ce qu’elles ratent

Les équipes qui s’en aperçoivent choisissent en général l’un de deux schémas.

**L’anti-rebond (debounce).** Attendre un court instant après un signal, et n’actualiser que si aucun autre signal n’arrive. Cela réduit le nombre d’appels, mais ajoute un délai à chaque actualisation, y compris celle que l’utilisateur attend, et permet encore à deux actualisations de se chevaucher si la première est lente.

**Partager la requête en cours.** Si une actualisation du profil tourne déjà, les nouvelles demandes l’attendent et reçoivent son résultat. Cela supprime les doublons, mais laisse un trou subtil : **un signal qui arrive pendant l’actualisation est satisfait par un résultat qui a commencé avant lui.** Si une notification dit « le profil a changé » alors qu’une actualisation est déjà à mi-chemin, celle-ci a peut-être lu les anciennes données. Le nouveau signal est absorbé, et la mise à jour est perdue.

Ce que vous voulez vraiment se trouve entre les deux : regrouper tout ce qui est identique, ne jamais lancer deux fois le même travail en même temps, et ne jamais perdre un signal arrivé en retard.

## Regrouper les signaux en une seule actualisation

C’est ce que fait notre paquet open source [`invalidation_coordinator`](https://pub.dev/packages/invalidation_coordinator). Au lieu que chaque partie de l’application lance sa propre actualisation, chacune dit simplement *ce qui* est périmé, avec une clé :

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

// De n'importe où : l'écran, le gestionnaire de notifications, le cycle de vie...
coordinator.invalidate(Resource.profile);
```

Le coordinateur suit ensuite trois règles.

**1. La même clé, dite plusieurs fois, est un seul travail.** Les signaux `profile, profile, inbox, profile` deviennent un seul lot : `{profile, inbox}`. Cinq raisons d’actualiser le profil donnent toujours une seule actualisation du profil.

**2. Un seul lot tourne à la fois.** Il n’y a jamais une seconde actualisation à côté de la première : deux réponses pour les mêmes données ne peuvent donc jamais revenir dans le mauvais ordre. Tant que chaque actualisation de ces données passe par le coordinateur, la situation de concurrence décrite plus haut ne peut pas se produire.

**3. Les signaux arrivés pendant une actualisation sont gardés pour un lot de plus.** C’est précisément ce que rate le partage de la requête en cours. Si `profile` et `transactions` sont invalidés pendant que `{profile, inbox}` tourne, ils ne sont pas absorbés par le lot déjà commencé. Ils forment le lot suivant, lancé dès que l’actuel se termine :

```text
en cours :  {profile, inbox}
arrivent :  profile, transactions, profile
suivant :   {profile, transactions}
```

La notification qui disait « le profil a changé » en pleine actualisation obtient une actualisation lancée après elle. Aucune mise à jour n’est perdue, et rien ne tourne pourtant deux fois en même temps.

## Erreurs, attente et arrêt

Quelques détails qui le rendent sûr dans une vraie application :

- **Les échecs sont signalés, pas retentés.** Un lot en échec est transmis à `onError` avec exactement les clés sur lesquelles il travaillait. Le coordinateur ne réessaie pas de lui-même, car la fréquence des nouvelles tentatives, et le moment d’abandonner, sont des décisions de l’application. Si un nouveau signal pour la même clé est arrivé entre-temps, ce nouveau travail est tout de même effectué.
- **On peut attendre que tout se calme.** `await coordinator.idle` se termine quand rien n’est en attente ni en cours, ce qui est utile dans les tests et avant d’afficher un état « vous êtes à jour ».
- **Il s’arrête proprement.** `close()` cesse immédiatement d’accepter de nouveaux signaux, et termine tout ce qui a déjà été accepté : une déconnexion ne coupe pas une actualisation en deux.
- **Les clés peuvent porter un périmètre.** Si plusieurs comptes ou sessions peuvent coexister, incluez le compte dans la clé, pour qu’un signal concernant un utilisateur ne déclenche jamais l’actualisation d’un autre.

## Quand ne pas l’utiliser

C’est un outil volontairement petit, et sa documentation dit clairement où il ne convient pas. Ce n’est pas le bon choix quand :

- chaque événement doit être conservé et traité dans l’ordre, comme des messages ou des événements d’analyse ;
- chaque appelant a besoin de son propre résultat ;
- le travail doit survivre à la fermeture de l’application (c’est le rôle d’une file persistante) ;
- vous avez besoin de nouvelles tentatives automatiques, d’attente progressive, d’annulation ou de limites de débit ;
- des clés différentes doivent s’actualiser en parallèle.

Il travaille en mémoire, en Dart comme en Flutter, sans aucune dépendance. Ce n’est ni un bus d’événements ni une bibliothèque de gestion d’état, et il ne cherche pas à remplacer la vôtre. Il s’assure seulement que lorsque plusieurs parties de l’application disent « ceci est périmé », l’application fait le minimum de travail pour redevenir à jour.

## Comment savoir si votre application en a besoin

Ouvrez l’application avec un inspecteur réseau, et faites trois choses à la suite : ramenez l’application depuis l’arrière-plan, recevez une notification, et tirez pour actualiser. Comptez les requêtes pour la même ressource. Si vous voyez le même appel plus d’une fois en quelques secondes, ou un écran qui repasse deux fois par son état de chargement, l’application a plusieurs voix qui demandent la même actualisation, et rien pour les coordonner.

## En bref

- Que plusieurs parties d’une application demandent une actualisation est normal. Exécuter chacune de ces demandes est le problème.
- Cela gaspille données et batterie, fait clignoter les écrans, et peut laisser une réponse ancienne écraser une plus récente.
- L’anti-rebond ajoute du délai ; partager la requête en cours peut perdre une mise à jour arrivée pendant celle-ci.
- Regroupez les clés identiques, lancez un lot à la fois, et gardez les signaux tardifs pour le lot suivant. C’est toute l’idée de `invalidation_coordinator`.

*`invalidation_coordinator` est open source sur [pub.dev](https://pub.dev/packages/invalidation_coordinator), créé par [Hachem Djefafla](https://hachem-djefafla.netlify.app/). Si votre application fait plus de requêtes que ses utilisateurs ne font de gestes, [parlez-nous-en](/fr/contact). À lire aussi : [Trouver les fuites de mémoire d’une application Flutter](/fr/blog/flutter-memory-leaks), du même auteur.*
