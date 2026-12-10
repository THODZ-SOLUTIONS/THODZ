---
title: 'Concevoir des applications arabes d’abord : RTL, dates hégiriennes et textes mixtes qui tiennent'
description: 'Traduire les textes n’est que le dixième facile de la prise en charge de l’arabe. Le reste, c’est le sens de lecture, les numéros dans les phrases, les chiffres, le calendrier et les polices.'
metaTitle: 'Des applications en arabe qui ne cassent pas'
metaDescription: 'Traduire les textes est la partie facile de l’arabe. Sens de lecture, textes mixtes, chiffres, dates hégiriennes et polices : là où les apps cassent.'
date: 2026-12-09
author: 'Hatem Telli'
authorUrl: 'https://portfolio-khaki-eta-eqr8dhxgsg.vercel.app/fr'
---

La plupart des applications « prennent en charge l’arabe » de la même façon : quelqu’un traduit le fichier de textes, l’arabe apparaît à l’écran, et la fonctionnalité est déclarée terminée. Puis un arabophone ouvre l’application. La flèche de retour pointe du mauvais côté, un numéro de téléphone au milieu d’une phrase s’affiche dans le désordre, les prix utilisent des chiffres que personne n’utilise dans ce pays, et la police change au milieu de la ligne.

Aucun de ces problèmes n’est un problème de traduction. La traduction, c’est le dixième facile du travail. Le reste tient en quelques décisions peu coûteuses au début d’un projet et chères à la fin, et c’est le sujet de cet article. L’essentiel de notre travail client est arabe d’abord, dont l’[application de location de voitures](/fr/work/djalil-location) dont nous avons déjà parlé, le [tableau de bord logistique](/fr/work/logistics-dashboard) et l’application de livraison [SahaFood](/fr/work/sahafood) : ce sont donc les décisions que nous prenons désormais dès le premier jour.

## 1. Inverser la mise en page, pas le contenu

Dans une langue de droite à gauche, tout le sens de lecture s’inverse : la navigation passe à droite, le texte s’aligne à droite, et « suivant » pointe vers la gauche. Cela devrait se faire automatiquement, et ce n’est le cas que si la mise en page ne parle jamais de gauche ni de droite.

- Sur le web, utilisez les **propriétés logiques** : `margin-inline-start` plutôt que `margin-left`, `text-align: start` plutôt que `left`, et `dir="rtl"` sur le document. Le navigateur inverse alors tout pour vous.
- En Flutter, utilisez les variantes **directionnelles** : `EdgeInsetsDirectional`, `AlignmentDirectional`, `PositionedDirectional`. Un simple `EdgeInsets.only(left: 16)` reste à gauche pour toujours.

Décidez ensuite de ce qui ne doit *pas* s’inverser. Les flèches qui signifient « retour » ou « suivant » s’inversent. Un bouton lecture, une horloge, un logo, un numéro de téléphone ou une plaque d’immatriculation, non. Pas plus que des extraits de code ou un curseur de volume. Écrivez cette liste noir sur blanc : une règle globale « inverser toutes les icônes » inversera la mauvaise moitié.

Dans l’application de location, chaque écran existe en arabe, en français et en anglais, et chacun a été vérifié en arabe, avec la barre latérale à droite. Cette vérification a révélé des défauts de mise en page qu’aucune relecture du fichier de traduction n’aurait trouvés.

## 2. Les textes mixtes, là où tout casse vraiment

Une phrase arabe qui contient un numéro de téléphone, une plaque, un IBAN ou un nom de marque en lettres latines est une phrase à deux sens. Unicode dispose d’un algorithme pour la mettre en page, et il fonctionne bien pour les mots. Il a plus de mal avec les **caractères neutres** (espaces, tirets, barres obliques, signes plus) qui prennent le sens de ce qui les entoure.

Le résultat est un bug bien connu : une plaque comme `14347-123-07` ou un numéro comme `+213 555 12 34 56`, placé dans un texte arabe, s’affiche avec ses groupes dans le mauvais ordre. Chaque caractère est juste, et la valeur est fausse.

La solution consiste à **isoler** chaque valeur qui a son propre sens :

- Sur le web, entourez-la d’un `<bdi>`, ou donnez à l’élément `dir="ltr"`. Dans du texte brut, les caractères d’isolement Unicode (`U+2066` … `U+2069`) font la même chose.
- En Flutter, donnez à ce `Text` un `textDirection: TextDirection.ltr` explicite, ou enveloppez-le dans un `Directionality`.

Notre contrat de location est un bon test de résistance : chaque ligne mélange des libellés arabes avec le nom latin du client, un numéro de permis, un numéro de téléphone et une plaque. Chaque valeur est isolée, et c’est pour cela qu’il s’imprime correctement.

Une règle qui évite beaucoup de débogage : **isolez dans le composant, pas dans les données.** Un composant `Téléphone` ou `Plaque` qui s’isole toujours lui-même sera juste partout où on l’utilise.

## 3. « Arabe » ne dit pas quels chiffres utiliser

Deux jeux de chiffres sont d’usage courant en arabe : les chiffres occidentaux (`0123456789`) et les chiffres arabes orientaux (`٠١٢٣٤٥٦٧٨٩`). Celui qui est attendu dépend du pays, pas de la langue. Demandez au formateur standard, et le même nombre revient de trois façons :

| Locale | `1234.5` s’affiche |
| --- | --- |
| `ar-SA` (Arabie saoudite), `ar-EG` (Égypte) | ١٬٢٣٤٫٥ |
| `ar-AE` (Émirats arabes unis) | 1,234.5 |
| `ar-DZ` (Algérie), `ar-MA`, `ar-TN` | 1.234,5 |

C’est ce que renvoie le formateur intégré aux navigateurs et à Node actuels. Un client algérien attend des chiffres occidentaux avec une virgule décimale, un peu comme en français. Un client saoudien attend généralement des chiffres arabes orientaux. Une application qui formate tous les nombres avec un simple `ar` sera juste sur un de ces marchés et légèrement étrangère sur les autres.

Donc : **formatez avec la locale complète, pays compris**, stockez les nombres et les dates bruts, et traitez le style de chiffres comme un réglage par marché, pas comme une propriété de la langue.

## 4. Les dates qui rythment la vie de vos clients

Promotions du Ramadan, livraisons de l’Aïd, rendez-vous organisés autour des heures de prière et des fêtes : une grande partie du public arabe s’organise selon le calendrier **hégirien**, même quand la date officielle est grégorienne. Afficher la date hégirienne à côté de la date grégorienne est souvent le détail le plus apprécié d’un écran de réservation ou de livraison.

Il y a un piège à connaître avant de s’y lancer. Il n’existe pas un seul calendrier hégirien :

- Le calendrier **tabulaire** (civil) est purement arithmétique : un cycle fixe de 30 ans, toujours la même réponse.
- **Umm al-Qura** est le calendrier officiel de l’Arabie saoudite, publié à l’avance.
- De nombreux pays font commencer les mois religieux à l’**observation de la lune**, annoncée la veille au soir.

Ils peuvent différer d’un jour. Pour l’affichage, les rappels et les tests, un calendrier déterministe est le bon outil. Pour le premier jour réel de l’Aïd, fiez-vous à l’annonce, pas à l’arithmétique.

C’est le compromis que notre paquet open source [`hijri_toolkit`](https://pub.dev/packages/hijri_toolkit), créé par [SeifEddine Chebel](https://cseifeddine.tech/), rend explicite. Il implémente le calendrier tabulaire en Dart pur, avec les noms de mois en arabe ou en anglais et l’un ou l’autre jeu de chiffres :

```dart
import 'package:hijri_toolkit/hijri_toolkit.dart';

final hijri = HijriDate.fromDateTime(DateTime(2023, 7, 18));
// HijriDate(1445-1-1)

final formatter = HijriFormatter(
  pattern: 'EEEE، d MMMM yyyy',
  locale: HijriLocale.ar,
  digits: HijriDigits.arabic,
);
formatter.format(hijri); // الثلاثاء، ١ محرم ١٤٤٥
```

Sur le web, `Intl.DateTimeFormat` sait formater directement des dates hégiriennes en ajoutant un calendrier à la locale, par exemple `ar-SA-u-ca-islamic-umalqura`.

## 5. Les polices : l’arabe a besoin de la sienne

Une police qui « prend en charge l’arabe » parce que le système bascule sur une autre police pour les lettres arabes produit des lignes où les deux écritures ne s’accordent ni en taille, ni en graisse, ni en hauteur. Cela a l’air cassé même quand rien ne l’est.

- **Choisissez une famille dessinée pour l’arabe et le latin ensemble**, et embarquez-la dans l’application au lieu de compter sur la police de secours de chaque appareil. L’application de location embarque Readex Pro exactement pour cette raison.
- **Donnez plus d’interlignage à l’arabe.** Ses lettres montent et descendent plus loin que les lettres latines, et un interlignage serré les rogne.
- **N’ajoutez jamais d’espacement entre les lettres à un texte arabe.** Les lettres arabes se lient à leurs voisines. Les écarter casse les liaisons et rend les mots plus difficiles à lire. Les systèmes de design qui espacent tous les titres ont besoin d’une exception pour l’arabe.

## 6. Le tester comme une fonctionnalité, pas comme une traduction

La prise en charge de l’arabe se dégrade. Quelqu’un ajoute un écran dans l’urgence, code un `left` en dur, ou ajoute un texte anglais dans un seul fichier. La façon de la préserver est d’en faire quelque chose que la compilation vérifie :

- **Parité des clés.** La compilation de l’application de location échoue si le fichier arabe ou anglais manque d’une seule clé présente dans le fichier français, sur plus de 450 textes.
- **Chaque écran en RTL.** Des captures ou des tests de référence en arabe, pas seulement dans la langue par défaut.
- **Le pire contenu.** Des noms arabes longs, des valeurs à sens mixte et de grandes tailles de police, ensemble. L’article de Hachem Djefafla [*Before you write a line of Flutter*](/en/blog/before-you-write-a-line-of-flutter) (en anglais) présente un banc de test qui exécute exactement cette matrice et fait échouer la compilation au moindre débordement.

## La liste de contrôle

| Décision | À faire dès le premier jour |
| --- | --- |
| Sens de mise en page | Uniquement des propriétés logiques / directionnelles ; une liste écrite de ce qui ne s’inverse pas |
| Valeurs à sens mixte | Isoler téléphones, plaques, IBAN et noms latins dans leurs composants |
| Chiffres et séparateurs | Formater avec la locale du pays ; stocker les valeurs brutes ; style de chiffres par marché |
| Calendriers | Hégirien à côté du grégorien ; déterministe pour l’affichage, annonces pour les dates religieuses |
| Polices | Une famille dessinée pour les deux écritures, embarquée ; plus d’interlignage ; pas d’espacement des lettres en arabe |
| Régression | Contrôle de parité des clés à la compilation ; captures en RTL ; un test du pire contenu |

Rien de tout cela ne coûte cher au début d’un projet. Tout cela coûte cher à ajouter après coup à une application construite de gauche à droite et traduite à la fin. C’est pourquoi nous traitons l’arabe comme un point de départ, pas comme une langue ajoutée plus tard.

*Vous visez un marché arabophone, ou vous ajoutez l’arabe à un produit existant ? [Parlez-nous-en](/fr/contact). `hijri_toolkit` est open source sur [pub.dev](https://pub.dev/packages/hijri_toolkit).*
