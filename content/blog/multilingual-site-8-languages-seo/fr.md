---
title: 'Un site en 8 langues, arabe compris : hreflang, droite à gauche, et les vérifications avant chaque mise en ligne'
description: 'Traduire les textes, c’est la partie visible. Indiquer aux moteurs de recherche quelle page est dans quelle langue, et repérer les erreurs que personne ne voit, c’est le reste. Ce que nous avons appris en construisant thodz.com en 8 langues.'
metaTitle: 'Un site en 8 langues : hreflang, RTL et SEO'
metaDescription: 'Traduire les textes, c’est la partie visible. Dire à Google quelle page est en quelle langue, et repérer ce que personne ne voit, c’est le reste.'
date: 2026-12-10
author: 'Hatem Telli'
authorUrl: 'https://portfolio-khaki-eta-eqr8dhxgsg.vercel.app/fr'
---

thodz.com est publié en huit langues : anglais, français, arabe, espagnol, allemand, néerlandais, japonais et portugais. L’arabe se lit de droite à gauche, le japonais demande d’autres polices et d’autres espacements, et chaque page doit indiquer aux moteurs de recherche dans quelle langue elle est écrite et où se trouvent ses traductions.

Les traductions étaient le travail visible. La plupart des bugs étaient invisibles. Une page parfaite dans le navigateur disait tout autre chose à Google dans son `<head>`. Rien n’échouait, rien n’avertissait, et le seul symptôme était des pages qui disparaissaient peu à peu des résultats de recherche.

Cet article parle de cette partie invisible : les décisions qui comptent pour un site multilingue, les erreurs que nous avons faites, et les vérifications qui les empêchent désormais de revenir.

## Une adresse par langue, et une règle pour la choisir

Chaque page vit sous sa langue : `/en/about`, `/fr/about`, `/ar/about`. Aucune page n’existe sans langue dans son adresse.

Un visiteur qui arrive sur `thodz.com` tout court est redirigé vers sa langue, dans cet ordre : la langue qu’il a lui-même choisie plus tôt dans le sélecteur de langue, puis celle que demande son navigateur, puis l’anglais. Un choix du visiteur l’emporte toujours sur une supposition.

Deux raisons à cette structure. Chaque version linguistique a sa propre adresse, qu’on peut partager, enregistrer et indexer. Et les moteurs de recherche voient huit pages distinctes, plutôt qu’une seule adresse dont le contenu change selon qui la demande, ce qu’ils gèrent mal.

## hreflang : dire aux moteurs que les pages sont des traductions

Huit versions de la même page ressemblent, pour un moteur de recherche, à huit pages qui disent la même chose. Les balises `hreflang` dans le `<head>` de chaque page disent le contraire : « voici la version française, et voici les versions anglaise, arabe et allemande ». Bien faites, elles permettent à Google de montrer à chaque visiteur la version dans sa langue, et les versions se renforcent au lieu de se concurrencer.

Trois règles que nous avons appris à respecter :

- **Chaque page se désigne elle-même comme version principale (sa canonique).** C’est l’erreur que nous avons réellement commise. Une fonction construisait correctement la liste des traductions, mais fixait la canonique de chaque page sur la page anglaise. Les huit langues disaient donc à Google « la vraie page est l’anglaise », et sept d’entre elles demandaient, de fait, à être retirées des résultats. Rien ne paraissait faux dans le navigateur. La Search Console signalait des pages « autre page avec balise canonique correcte », et seule la lecture du `<head>` d’une page française en montrait la raison.
- **La version par défaut (`x-default`) pointe vers une vraie page.** Elle désigne la page anglaise, et non le domaine seul, parce que le domaine seul est une redirection, pas une page.
- **Ne lister que les traductions qui existent.** Certaines pages, comme nos pages de services, n’existent pour l’instant qu’en trois langues. Lister les cinq autres enverrait les moteurs vers des pages absentes.

Le plan du site (sitemap) utilise exactement la même fonction pour construire sa liste de traductions : le sitemap et les pages ne peuvent donc pas se contredire.

## Ne pas publier de l’anglais sous une adresse traduite

Quand une traduction n’est pas prête, il est tentant d’afficher pour l’instant le texte anglais à `/de/...`. Nous avons décidé de ne pas le faire.

Pour un moteur de recherche, un texte anglais à une adresse allemande est une quasi-copie de la page anglaise. Au mieux il est ignoré. Au pire il fait baisser la façon dont le site est jugé dans cette langue. Une page qui n’a pas été entièrement traduite **n’existe donc pas** dans cette langue : pas d’adresse, pas d’entrée dans le sitemap, aucun lien de traduction vers elle. Notre liste des pages en attente de traduction est un fichier du dépôt, pas du texte anglais caché sous une adresse allemande.

La même idée vaut à l’intérieur d’une page. Notre contenu est écrit une fois en anglais, et chaque langue y ajoute ses traductions. Cela garde images et adresses à un seul endroit, mais cache un piège : un champ que personne n’a traduit affiche discrètement le texte anglais. Une étude de cas allemande avec un paragraphe anglais passe une relecture rapide, et se lit pour Google comme un demi-doublon.

## Droite à gauche, et une police par langue

L’arabe inverse toute la mise en page : navigation à droite, texte aligné à droite, flèches dans l’autre sens. Cela fonctionne automatiquement quand les styles ne disent jamais « gauche » ou « droite », seulement « début » et « fin », et quand chaque page arabe déclare `dir="rtl"`. Nous avons détaillé le reste, des textes à sens mixte aux chiffres et dates arabes, dans [Concevoir des applications arabes d’abord](/fr/blog/arabic-first-apps-rtl-hijri).

C’est dans les polices que les langues diffèrent le plus :

- **L’arabe a sa propre police partout.** La police latine de la marque n’a pas de lettres arabes, et laisser le navigateur combler les trous avec une police système quelconque a l’air cassé. Sur les pages arabes, une seule famille couvrant l’arabe et le latin prend tous les rôles, code compris.
- **L’espacement des lettres est désactivé pour l’arabe et le japonais.** Les lettres arabes se lient entre elles, et les écarter casse les liaisons. Les caractères japonais remplissent déjà leur espace, et un espacement supplémentaire sépare les mots.
- **Le japonais utilise les polices système du lecteur.** Une police web japonaise complète pèse plusieurs mégaoctets. Chaque grand système en fournit déjà une bonne : le site les énumère, et garde la police de la marque pour les seuls mots latins, comme les noms et les termes techniques.
- **Chaque langue ne précharge que sa propre police** : un visiteur francophone ne télécharge jamais de lettres arabes.

Même la vérification de la longueur des titres connaît les langues : un caractère japonais occupe environ deux fois la largeur d’un caractère latin dans les résultats de recherche, il compte donc double.

## Les vérifications qui tournent avant chaque mise en ligne

Chacune des erreurs ci-dessus était silencieuse. Elle passait la compilation, paraissait juste dans le navigateur, et n’était trouvée qu’en lisant le HTML généré à la main. Chacune est donc devenue une règle qui tourne automatiquement, et **la compilation échoue si l’une d’elles est enfreinte**.

Avant la compilation, un premier script vérifie les traductions :

- chaque libellé qui existe en anglais existe dans toutes les autres langues ;
- chaque champ traduit dans une langue est traduit dans toutes les langues qui publient cette page. Le script apprend quels champs sont traduisibles à partir du contenu lui-même : un nouveau champ ajouté dans une langue montre immédiatement quelles autres langues ne l’ont pas.

Après la compilation, un second script lit le HTML final de chaque page, parce que ce qui compte, c’est ce que Google reçoit vraiment :

| Vérification | L’erreur qu’elle empêche |
| --- | --- |
| La canonique est l’adresse de la page elle-même, dans sa propre langue | Sept langues qui demandent à être retirées des résultats |
| Exactement un `<h1>` | Des pages sans titre principal clair, ou avec plusieurs |
| Le titre et la description tiennent dans un résultat de recherche, caractères japonais comptés double | Des titres coupés au milieu dans les résultats |
| Deux pages d’une même langue ne partagent ni titre ni description | Des pages qui se concurrencent sur la même recherche |
| Les liens de traduction sont présents, incluent `x-default` et la page elle-même | Des moteurs qui ne relient pas les versions entre elles |
| `<html lang>` correspond à la langue, et les pages arabes sont en `dir="rtl"` | Une page arabe par son contenu mais pas par son sens déclaré |
| La description d’une page traduite n’est pas identique à l’anglaise | De l’anglais qui s’infiltre discrètement dans une page traduite |

Cette dernière règle existe parce que c’est arrivé. Des pages arabes et japonaises affichaient un texte traduit à l’écran, mais des descriptions anglaises dans les résultats de recherche, à cause de l’ordre dans lequel contenus anglais et traduits étaient combinés. La page était juste ; la balise était fausse.

## Ce que cela donne

Aucune de ces règles n’est astucieuse. Chacune est une erreur que nous avons faite une fois, écrite pour que la compilation l’attrape la fois suivante. Ensemble, elles permettent d’ajouter une page en huit langues, ou de changer la construction des titres, sans que personne ne lise le HTML à la main, et donnent aux sites arabe, japonais et allemand le même soin qu’au site anglais.

## En bref

- Une adresse par langue, et une redirection qui respecte d’abord le choix du visiteur.
- Chaque page se désigne comme canonique, ne liste que les traductions qui existent, et fait pointer `x-default` vers une vraie page.
- Ne publiez jamais d’anglais sous une adresse traduite. Retenez la page jusqu’à ce qu’elle soit traduite.
- Le sens de lecture et les polices se décident par langue : l’arabe a besoin de sa propre police et d’aucun espacement des lettres, le japonais est mieux servi par les polices système.
- Transformez chaque erreur silencieuse en vérification qui fait échouer la compilation. Le navigateur ne vous dira rien, et Google ne vous le dira que trop tard.

*thodz.com est construit avec Next.js et déployé sur Cloudflare. Si vous emmenez un produit vers de nouvelles langues, arabe compris, [parlez-nous-en](/fr/contact). À lire aussi : [Concevoir des applications arabes d’abord](/fr/blog/arabic-first-apps-rtl-hijri).*
