---
title: 'Pourquoi vos notifications push n’arrivent plus sur Android 13+ et iOS'
description: 'Votre fournisseur indique que le message est parti. Le client ne l’a jamais vu. L’autorisation de notifier se mérite désormais, et la plupart des applications la demandent mal.'
metaTitle: 'Pourquoi vos notifications push n’arrivent plus'
metaDescription: 'Le message est « envoyé », le client ne l’a jamais vu. Comment fonctionne l’autorisation de notifier sur Android 13+ et iOS, et comment bien la demander.'
date: 2026-12-08
author: 'Hachem Djefafla'
authorUrl: 'https://hachem-djefafla.netlify.app/'
---

Une boutique lance une promotion pour le week-end. L’équipe marketing rédige le message, le fournisseur de push le déclare envoyé à tous les appareils, et il ne se passe rien. Pas de pic de commandes, pas de plainte non plus. Le message ne s’est tout simplement jamais affiché sur la plupart des téléphones auxquels il était destiné.

Rien n’a planté et aucun tableau de bord n’est passé au rouge. C’est ce qui rend cette panne coûteuse : tout ce qui se trouve en amont du téléphone signale un succès. Le travail du fournisseur est de livrer le message à l’appareil. Savoir si l’appareil a le droit de l’*afficher* est une autre question, tranchée par une autorisation que beaucoup d’applications n’ont jamais vraiment obtenue.

## Ce qui a changé

Pendant des années, les applications Android pouvaient afficher des notifications par défaut. Depuis **Android 13**, afficher une notification exige une autorisation à l’exécution (`POST_NOTIFICATIONS`), du même type que l’appareil photo ou la localisation. Une application qui cible Android 13 ou plus démarre, sur une nouvelle installation, avec les notifications désactivées, jusqu’à ce que l’utilisateur dise oui.

Google Play exige que les applications ciblent des versions récentes d’Android pour publier des mises à jour : toute application maintenue est donc concernée, que son équipe l’ait remarqué ou non. Une application mise à jour pour respecter l’exigence du store, mais à qui l’on n’a jamais appris à demander l’autorisation, continue d’envoyer des messages que le téléphone écarte sans bruit.

iOS a toujours fonctionné ainsi, avec deux détails qui comptent :

- La boîte de dialogue système n’apparaît **qu’une fois**. Si l’utilisateur touche « Refuser », l’application ne pourra plus jamais l’afficher. Le seul retour possible passe par l’utilisateur lui-même, dans les Réglages.
- iOS propose aussi une autorisation **provisoire** : des notifications livrées discrètement dans le Centre de notifications, sans demander d’abord, pour que l’utilisateur décide plus tard s’il les veut sur l’écran verrouillé.

Sur les deux plateformes, l’autorisation est donc une chance qu’on n’a qu’une fois. La plupart des applications la gâchent au premier lancement, avant que l’utilisateur n’ait la moindre raison de dire oui.

## Demander au bon moment

La plus grande amélioration n’est pas technique. Elle consiste à demander au moment où la réponse est évidemment oui :

- juste après une commande (« Vous voulez savoir quand elle est en route ? »),
- après la prise d’un rendez-vous (« Nous vous le rappellerons la veille »),
- après avoir suivi une boutique ou enregistré une recherche.

Avant la boîte de dialogue système, affichez votre propre petit écran qui explique le bénéfice en une phrase, avec deux boutons : « Activer » et « Plus tard ». Si l’utilisateur choisit « Plus tard », **vous n’avez pas grillé votre chance**. La boîte de dialogue système n’est jamais apparue : vous pourrez redemander plus tard, à un meilleur moment.

Cet écran a l’air d’un détail de présentation. C’est la différence entre un utilisateur qui a dit « pas encore » et un utilisateur qu’on ne peut plus atteindre qu’à travers les Réglages.

## Là où le code se trompe

C’est ici que se cachent les bugs subtils. Chacun des quatre cas ci-dessous est une situation que notre paquet open source [`push_permission_flow`](https://pub.dev/packages/push_permission_flow) existe pour gérer.

**« Plus tard » n’est pas « refusé ».** Beaucoup d’implémentations stockent un simple booléen : un utilisateur qui a reporté sa décision est traité exactement comme celui qui a refusé, et l’application ne redemande plus jamais. Le report décidé par l’application et la réponse du système d’exploitation sont deux faits différents, et doivent être stockés séparément.

**Android ne peut pas toujours dire ce qui s’est passé.** Sur Android 13+, la plateforme peut renvoyer un statut qui ressemble à un refus pour une application qui n’a *jamais demandé*, et le même statut pour une application que l’utilisateur a *vraiment refusée*. Interroger la plateforme seule ne permet pas de les distinguer. La seule solution est de se souvenir, de façon durable, si une demande a déjà été faite.

**L’application peut mourir pendant la demande.** L’utilisateur a la boîte de dialogue sous les yeux, passe à autre chose, et le système ferme l’application. Au retour, a-t-il répondu ? Un code qui suppose « pas de réponse, donc jamais demandé » réaffichera la boîte de dialogue, et sur Android ce second refus peut rendre le refus définitif.

**La réponse peut changer dans votre dos.** L’utilisateur désactive les notifications dans les Réglages puis revient dans l’application, qui se croit toujours autorisée.

Le paquet traite ces cas comme une petite machine à états. Il conserve un historique durable à côté du statut réel de la plateforme, et il enregistre « une demande est en cours » *avant* d’appeler le système. Si l’application meurt entre les deux, le lancement suivant sait que le résultat est incertain et refuse de deviner :

```dart
final flow = PushPermissionFlow(
  gateway: myPlatformGateway, // enveloppe l'API d'autorisation de la plateforme
  ledger: myDurableLedger,    // conserve l'historique des demandes
);

// Au démarrage, et à chaque retour depuis les réglages système.
final state = await flow.refresh();

if (state == PushPermissionState.notDetermined) {
  // Afficher d'abord votre propre écran d'explication.
}

// L'utilisateur a choisi « Plus tard » sur cet écran : on le retient,
// sans prétendre que le système a dit non.
await flow.deferPermission();

// Plus tard, à un moment qui a du sens :
final result = await flow.requestPermission();
if (result.allowsPush) {
  // Enregistrer le jeton de l'appareil auprès de votre backend.
}
```

`allowsPush` n’est vrai que dans deux états : autorisé, et provisoire sur iOS. Tout cas ambigu se résout en `unavailable`, la réponse sûre, plutôt qu’en une supposition qui pourrait déclencher une nouvelle demande.

## Ce qu’il faut vérifier dans votre application

Vous n’avez pas besoin de notre paquet pour régler cela. Vous avez besoin de répondre à cinq questions :

| Question | Pourquoi c’est important |
| --- | --- |
| Demandons-nous au premier lancement, ou après un moment qui le justifie ? | C’est au premier lancement que les utilisateurs refusent le plus. |
| Affichons-nous notre propre explication avant la boîte de dialogue système ? | « Plus tard » chez nous ne coûte rien ; « Refuser » dans la boîte système coûte le canal. |
| Stockons-nous « reporté » séparément de « refusé » ? | Sinon, un report devient discrètement un non définitif. |
| Revérifions-nous le statut quand l’application revient au premier plan ? | Les utilisateurs le changent dans les Réglages, et l’application doit s’en apercevoir. |
| Mesurons-nous combien d’utilisateurs ont réellement les notifications activées ? | « Envoyé » dans le tableau de bord du fournisseur ne veut pas dire « vu ». |

La dernière ligne est celle que la plupart des équipes sautent, et celle qui vous dit si chaque promotion que vous payez atteint réellement quelqu’un. Si votre taux d’activation n’est pas sur un tableau de bord, vous mesurez la livraison au téléphone, pas à la personne qui le tient.

## Ce que le paquet garantit

Ce que nous attendions de lui, et ce que ses tests verrouillent :

- « Plus tard » est enregistré comme une décision de l’application, jamais comme un refus : un utilisateur qui a reporté peut être sollicité à nouveau.
- Une demande interrompue par la fermeture de l’application ne peut jamais se transformer en seconde demande automatique. Une nouvelle tentative n’a lieu que si l’utilisateur la demande explicitement.
- Une réponse Android ambiguë est résolue à partir de l’historique enregistré, pas devinée.
- Deux parties de l’application qui demandent au même moment produisent une seule demande, pas deux boîtes de dialogue.
- Si le stockage échoue, le résultat est « indisponible » plutôt qu’un état sur lequel l’application ne pourrait pas compter après un redémarrage.

Ce qui reste dans votre application : l’écran d’explication, Firebase ou le fournisseur de votre choix, le jeton de l’appareil, et les mesures qui vous donnent votre vrai taux d’activation.

*`push_permission_flow` est open source et publié sur [pub.dev](https://pub.dev/packages/push_permission_flow). Il ne dépend ni de Flutter, ni de Firebase, ni d’un système de stockage, et s’intègre donc à une application existante sans rien remplacer. Si vos notifications se taisent, [parlez-nous de votre application](/fr/contact).*
