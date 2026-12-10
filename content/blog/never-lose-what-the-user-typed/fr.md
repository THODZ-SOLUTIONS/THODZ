---
title: 'L’utilisateur l’a saisi, l’application l’a perdu : préserver formulaires et écrans en Flutter'
description: 'Une minute dans une autre application, et le formulaire est vide, la liste revenue en haut. Pourquoi le système fait cela, et comment remettre l’utilisateur là où il en était.'
metaTitle: 'Formulaires Flutter : ne plus perdre la saisie'
metaDescription: 'Une minute ailleurs, et le formulaire est vide, la liste revenue en haut. Pourquoi Android et iOS font cela, et comment rendre à l’utilisateur sa saisie.'
date: 2026-12-10
author: 'SeifEddine Chebel'
authorUrl: 'https://cseifeddine.tech/'
---

Un client ouvre une application de livraison et commence à saisir une longue adresse : immeuble, étage, un repère pour le livreur. À mi-chemin, il passe dans ses messages pour copier le numéro d’appartement. Quand il revient, le formulaire est vide.

Ou bien : il fait défiler la moitié d’une liste de produits, en ouvre un, passe sur WhatsApp pour demander l’avis d’un ami, et revient sur une liste remontée tout en haut.

Ni l’un ni l’autre n’est un bug au sens habituel. Rien n’a planté, aucune erreur n’a été enregistrée, et l’application fonctionne parfaitement sur le téléphone du développeur. C’est le système d’exploitation qui fait son travail, face à une application à qui l’on n’a jamais dit quoi faire.

## Pourquoi l’application oublie

Les téléphones ont bien moins de mémoire que les applications que les gens laissent ouvertes. Quand l’utilisateur passe à autre chose, votre application passe en arrière-plan, et Android comme iOS sont libres de mettre fin à son processus pour faire de la place à ce qui est au premier plan. Cela arrive plus souvent sur les téléphones qu’utilisent réellement beaucoup de vos clients, ceux qui ont moins de mémoire, et davantage encore quand une application lourde, comme l’appareil photo ou un jeu, est ouverte entre-temps.

Quand l’utilisateur revient, le système relance votre application. Pour lui, c’est la même application qu’il a quittée il y a une minute, et il s’attend à la retrouver telle quelle. Pour votre code, c’est un nouveau départ : chaque contrôleur est neuf, chaque champ est vide, chaque liste est à la position zéro.

« Garder ce que l’utilisateur a saisi » n’a donc rien à voir avec une fuite de mémoire ou un widget reconstruit. La mémoire a disparu. Tout ce que vous voulez retrouver doit être écrit à un endroit qui survit au processus, avant que le processus ne se termine.

## Ce que perdent les utilisateurs, et ce que cela coûte

| Perdu | Ce que ressent l’utilisateur | Là où ça fait le plus mal |
| --- | --- | --- |
| Le texte d’un formulaire | « Je dois tout retaper » | Paiement, inscription, adresses, demandes au support, longs dossiers |
| La position de défilement | « J’en étais où ? » | Listes de produits, fils d’actualité, résultats de recherche, historique de discussion |
| L’onglet ou la page choisie | « Pourquoi suis-je revenu au premier onglet ? » | Profils, tableaux de bord, étapes d’accueil |
| Les sections dépliées | « J’avais déjà ouvert ces filtres » | Panneaux de filtres, FAQ, réglages |

Le formulaire est le plus coûteux. Un utilisateur qui doit retaper une adresse sur un téléphone lent est un utilisateur qui risque tout simplement de ne pas finir sa commande.

## Pourquoi la plupart des applications ne le corrigent jamais

Flutter propose une réponse intégrée, le système de restauration (`RestorationMixin` et `RestorableProperty`), et il mérite d’être connu. Mais le faire à la main pour chaque champ et chaque liste veut dire câbler contrôleurs, stockage, événements du cycle de vie et minutage dans chaque écran. Sur un vrai projet avec quarante formulaires, ce travail est rarement fait, et quand il l’est, il l’est de façon inégale.

C’est ce vide que comblent les deux paquets open source de SeifEddine Chebel. [`form_draft`](https://pub.dev/packages/form_draft) s’occupe de ce que l’utilisateur a saisi, et [`ui_memory`](https://pub.dev/packages/ui_memory) de l’endroit où il en était. Tous deux enveloppent les widgets que vous utilisez déjà au lieu de les remplacer.

## Garder ce que l’utilisateur a saisi

Avec `form_draft`, le formulaire que vous avez déjà reçoit un contrôleur avec un identifiant stable, et chaque champ à conserver reçoit une clé :

```dart
final controller = DraftController(
  id: 'delivery-address',                // stable, unique par formulaire
  store: FileDraftStore(directory),
  maxAge: const Duration(days: 7),
);

DraftForm(
  controller: controller,
  builder: (context) => Column(
    children: [
      DraftTextFormField(
        draftKey: 'street',
        decoration: const InputDecoration(labelText: 'Rue'),
      ),
      DraftTextFormField(
        draftKey: 'landmark',
        decoration: const InputDecoration(labelText: 'Repère pour le livreur'),
      ),
      DraftTextFormField(
        draftKey: 'card',
        draftable: false,                // jamais écrit sur le disque
      ),
    ],
  ),
);
```

La partie intéressante, c’est le minutage, car c’est là que les versions écrites à la main se trompent :

- **L’enregistrement se fait pendant la saisie, avec un court délai** (500 ms par défaut), pour ne pas écrire sur le disque à chaque frappe.
- **La modification en attente est écrite quand l’application passe en arrière-plan.** C’est le dernier moment sur lequel on peut compter, et un délai qui n’a pas encore expiré ferait sinon perdre les derniers mots.
- **La restauration a lieu avant la construction des champs** : le texte est simplement là quand l’écran apparaît, sans champs vides qui clignotent ni curseur qui saute.

Et les règles qui empêchent les brouillons de devenir un problème à leur tour :

- **Les vieux brouillons expirent.** Un formulaire à moitié rempli il y a trois semaines déroute plus qu’il n’aide : `maxAge` le supprime.
- **Les brouillons d’une ancienne version du formulaire sont écartés.** Quand vous changez les champs, vous incrémentez `schemaVersion`, et un brouillon écrit pour l’ancienne mise en page n’est pas forcé dans la nouvelle.
- **Le brouillon est supprimé une fois le formulaire envoyé**, avec `controller.discard()`, pour qu’une commande terminée ne revienne jamais sous forme de brouillon.
- **Vous pouvez demander d’abord.** Réglez `restoreOnStart: false` et affichez un bandeau « Reprendre votre dernier brouillon ? » au lieu de restaurer en silence.

## Remettre l’utilisateur là où il en était

`ui_memory` fait la même chose pour la position. Une liste retient sa position de défilement, une barre d’onglets l’onglet choisi, un `PageView` sa page, une section dépliable si elle était ouverte :

```dart
MemoryHost(
  controller: UiMemoryController(id: 'catalogue', store: FileMemoryStore(directory)),
  builder: (context) => RememberedScroll(
    memoryKey: 'product_list',
    builder: (context, controller) => ListView.builder(
      controller: controller,
      itemCount: products.length,
      itemBuilder: (_, i) => ProductTile(products[i]),
    ),
  ),
)
```

Le détail qui compte ici, c’est que le contenu a pu changer pendant l’absence. Si la liste est désormais plus courte que la position enregistrée, celle-ci est ramenée dans les limites au lieu de défiler dans le vide. Si un onglet ou une page n’existe plus, l’indice est vérifié contre les vraies bornes. Restaurer à l’aveugle, c’est ainsi que « se souvenir où j’en étais » devient un écran blanc.

## Ce qu’il ne faut jamais enregistrer

Les deux paquets stockent du JSON en clair dans le dossier de l’application. C’est le bon choix pour des données de confort, et le mauvais endroit pour tout ce qui est sensible. À exclure, à chaque fois :

- les mots de passe et les codes à usage unique,
- les numéros de carte et les cryptogrammes,
- tout ce que vous ne voudriez pas voir retrouvé sur un téléphone perdu.

Dans `form_draft`, c’est `draftable: false` sur le champ. Si un formulaire contient des données personnelles à protéger, fournissez au paquet un stockage sécurisé à la place du stockage par fichier par défaut : les deux paquets acceptent votre propre stockage.

## Comment le tester vous-même

Inutile d’attendre qu’un téléphone manque de mémoire. Sur Android, ouvrez l’écran, saisissez quelque chose, appuyez sur Accueil, puis mettez fin au processus depuis un ordinateur :

```bash
adb shell am kill com.example.yourapp
```

Rouvrez l’application depuis la liste des applications récentes. C’est exactement ce que fait le système sur le terrain, et en quelques secondes vous savez lesquels de vos formulaires et de vos listes y survivent. Faites-le une fois sur chaque écran important, et notez ceux qui échouent.

Les deux paquets ont aussi été conçus pour être testés sans téléphone : aucun n’utilise de canal de plateforme, leurs tests tournent donc sur n’importe quelle machine équipée de Flutter, sans émulateur.

## En bref

- Android et iOS mettent fin aux applications en arrière-plan pour libérer de la mémoire, et votre application revient comme un nouveau départ.
- Tout ce que vous voulez retrouver doit être enregistré avant : pendant la saisie, puis à nouveau quand l’application passe en arrière-plan.
- Restaurez avant la construction de l’écran, faites expirer les vieux brouillons, écartez ceux d’un ancien formulaire, et supprimez le brouillon une fois le formulaire envoyé.
- N’enregistrez jamais mots de passe, codes ou données de carte.
- Testez avec `adb shell am kill`, sans attendre que cela arrive à un client.

*`form_draft` et `ui_memory` sont open source sur pub.dev, créés par [SeifEddine Chebel](https://cseifeddine.tech/). Si votre application perd des clients entre « commencer » et « envoyer », [parlez-nous-en](/fr/contact). À lire aussi : l’article de Hachem Djefafla [Before you write a line of Flutter](/en/blog/before-you-write-a-line-of-flutter) (en anglais).*
