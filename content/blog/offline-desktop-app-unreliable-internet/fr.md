---
title: 'Une application de bureau pour une entreprise qui ne peut pas compter sur internet'
description: 'Quand la connexion tombe, le comptoir doit continuer à fonctionner. Ce qu’il a fallu pour qu’une application Windows hors ligne tourne sans risque pendant des années : base de données, sauvegardes, mises à jour, et le jour où quelque chose tourne mal.'
metaTitle: 'Une application de bureau qui marche hors ligne'
metaDescription: 'Quand la connexion tombe, le comptoir doit tourner. Base de données, sauvegardes chiffrées, mises à jour sûres et restauration hors ligne.'
date: 2026-12-10
author: 'Hatem Telli'
authorUrl: 'https://portfolio-khaki-eta-eqr8dhxgsg.vercel.app/fr'
---

Une agence de location de voitures fait l’essentiel de son activité au comptoir, en face à face. Un client est là, debout, et la question « cette voiture est-elle libre jeudi ? » appelle une réponse immédiate. Si la réponse dépend d’un site web, alors les jours où la connexion tombe, et il y en a, l’agence est fermée pendant que le client attend.

C’est le point de départ de [Djalil Location](/fr/work/djalil-location), l’application que nous avons construite pour faire tourner une agence de location : sa flotte, ses clients, ses réservations, ses disponibilités et ses contrats imprimés. Nous l’avons conçue comme une application de bureau Windows qui fonctionne entièrement hors ligne. Internet ne sert qu’à deux choses qui peuvent attendre : les sauvegardes et les mises à jour.

« Hors ligne » a l’air d’une simplification. Ce n’en est pas une. Sans serveur, tout ce qu’une équipe serveur gère d’habitude, comme les sauvegardes, les mises à jour et la restauration, doit se faire sur un seul PC, sans technicien, et sans jamais mettre les données en danger. Cet article parle de cette partie-là.

## Pourquoi une application de bureau, et une base de données locale

Une application web aurait été le choix par défaut. C’était le mauvais choix ici, pour trois raisons :

- **Elle doit fonctionner quand la connexion ne fonctionne pas.** Réservations, disponibilités et contrats servent au comptoir, à chaque fois.
- **C’est une seule agence.** Un propriétaire, un PC. Nul besoin d’un serveur pour partager des données entre plusieurs agences.
- **Le propriétaire possède ses données.** Tout vit sur sa machine, et n’en sort que chiffré.

Les données vivent donc dans **SQLite**, une base de données stockée dans un seul fichier sur le PC, et l’application est construite avec Electron, Vue 3 et TypeScript. SQLite est rapide, ne demande aucune installation, et inspire confiance depuis des décennies sur des milliards d’appareils. Deux réglages comptent dès le premier jour : la journalisation anticipée (WAL), pour que la lecture ne bloque jamais l’écriture, et les clés étrangères imposées, pour qu’une réservation ne puisse jamais pointer vers une voiture qui n’existe pas.

Une autre règle est imposée au démarrage : **une seule copie de l’application peut tourner à la fois.** Deux copies qui écrivent dans le même fichier de base de données, c’est le genre de problème qui n’apparaît jamais en test et toujours dans la vraie vie, le jour où le propriétaire double-clique deux fois sur l’icône. Un second lancement ramène simplement la fenêtre ouverte au premier plan.

## Des sauvegardes qui se font sans que personne n’y pense

Dans une agence sans service informatique, une sauvegarde qui dépend de la mémoire de quelqu’un n’existe pas. Les sauvegardes se font donc d’elles-mêmes :

- **Une copie locale à chaque démarrage de l’application**, et une autre **chaque soir à 20 h**. Si le PC était éteint à 20 h, la copie est faite dès que l’application est rouverte après cette heure.
- **Les 14 dernières copies locales sont conservées.** Les plus anciennes sont supprimées, et le disque ne se remplit jamais.
- **Chaque copie est faite avec la fonction de sauvegarde de SQLite**, qui produit une copie cohérente pendant que l’application continue de tourner. Copier directement le fichier de base pendant qu’il est utilisé, c’est la façon classique d’obtenir une sauvegarde qui ne s’ouvre pas.

Une copie locale protège contre les erreurs. Elle ne protège pas contre un ordinateur volé, un disque mort ou un incendie. Il y a donc une seconde couche.

## Des copies chiffrées dans le cloud, quand internet le permet

Une fois par jour, l’application envoie une copie vers un stockage cloud qui appartient à l’agence, chez n’importe quel fournisseur compatible S3, comme Cloudflare R2 ou Backblaze B2.

- **Elle est chiffrée avant de quitter le PC.** La copie est compressée puis chiffrée en AES-256-GCM, avec une clé dérivée d’une phrase secrète de sauvegarde. Le fournisseur de stockage ne voit jamais que des données illisibles.
- **Les secrets sont protégés par Windows.** La phrase secrète et la clé d’accès au stockage sont conservées chiffrées par la protection de données de Windows, liée au compte Windows du propriétaire, et non dans un simple fichier de réglages.
- **Elle garde un historique, pas seulement la dernière copie.** Une copie par jour, conservée 30 jours, plus la première copie de chaque mois, conservée 12 mois. Une erreur remarquée trois semaines plus tard peut encore être réparée.
- **Pas d’internet n’est pas une erreur.** Si l’envoi échoue, il est marqué en attente et retenté toutes les quelques minutes jusqu’à ce qu’il passe. Si aucune copie cloud n’a réussi depuis trois jours, l’application le signale dans ses réglages, car une sauvegarde qui s’est arrêtée en silence est pire qu’une sauvegarde qui n’a jamais existé : tout le monde croit qu’elle est là.

## La restauration doit être sûre, elle aussi

Restaurer est le bouton le plus dangereux de l’application : il remplace tout. Il est donc conçu pour ne jamais aggraver la situation :

1. Le fichier de sauvegarde est d’abord déchiffré et vérifié : est-ce bien une base SQLite, et contient-elle les tables attendues ? Un fichier erroné ou abîmé est refusé avant de toucher à quoi que ce soit.
2. **Une copie de l’état actuel est faite d’abord**, pour que la restauration puisse elle-même être annulée.
3. Le fichier restauré n’est pas remplacé pendant que l’application utilise la base. Il est mis de côté, l’application redémarre, et l’échange se fait avant l’ouverture de la base. Il n’existe aucun moment où la moitié des données est ancienne et l’autre nouvelle.

## Des mises à jour qui ne peuvent pas abîmer les données

Une application qui tourne pendant des années a besoin de mises à jour, et chaque mise à jour qui change la structure de la base est un moment à risque. Sur un serveur, un développeur surveillerait cette migration. Ici, elle tourne sur le PC du propriétaire, à une heure que personne n’a choisie.

Chaque mise à jour est donc protégée de la même façon :

- **Avant de modifier la base, l’application la copie.** S’il y a de vraies données à protéger, une copie est d’abord écrite dans le dossier des sauvegardes.
- **Si la modification échoue, la copie est remise en place**, et l’application affiche un message clair puis s’arrête. Elle n’ouvre jamais une base à moitié modifiée. Le message indique que les données sont intactes, et le journal nous dit ce qui s’est passé.
- **Le propriétaire décide quand installer.** L’application cherche les mises à jour au démarrage puis toutes les six heures, les télécharge en arrière-plan, puis propose « Redémarrer pour mettre à jour ». Elle ne s’installe jamais d’elle-même à la fermeture : une sauvegarde passe donc toujours d’abord, et une mise à jour n’interrompt jamais un client au comptoir.
- **Aucun droit administrateur nécessaire.** L’application s’installe pour l’utilisateur Windows courant : la mettre à jour ne demande pas quelqu’un qui connaisse un mot de passe administrateur.
- **Pas d’internet n’est, là encore, pas une erreur.** Une vérification échouée est enregistrée dans le journal et retentée à la suivante.

## Ce à quoi on ne pense qu’après

Quelques détails venus de la réflexion sur le PC plutôt que sur le code :

- **L’application se verrouille d’elle-même** après un temps d’inactivité choisi, et immédiatement quand Windows se verrouille ou se met en veille. Le PC du comptoir est souvent dans un espace partagé.
- **Chaque requête à l’intérieur de l’application est vérifiée.** Chacune est validée avant d’atteindre la base, et refusée si l’application est verrouillée : un bug dans un écran ne peut pas écrire de données invalides.
- **Les journaux restent sur le PC.** Les erreurs sont écrites dans un fichier local de taille limitée. Rien n’est envoyé nulle part, et le journal est là quand le support en a besoin.
- **Désinstaller garde les données.** Supprimer l’application ne touche ni à la base ni aux sauvegardes, et la réinstaller rouvre les mêmes données.

## Ce que nous testons

Les garanties ci-dessus ne valent que si quelque chose les vérifie. Le projet exécute 81 tests unitaires à chaque modification, sur les règles de réservation, les disponibilités, les sauvegardes, les migrations et l’envoi vers le stockage, ainsi qu’un test de bout en bout qui déroule tout le parcours du propriétaire sur l’application installée, pas seulement sur la version de développement.

## La version générale

L’essentiel s’applique à tout logiciel qui tourne là où personne ne peut s’en occuper : une caisse, un dossier patient de cabinet médical, le suivi des travaux d’un atelier. Quatre questions décident s’il survivra à ses premières années :

1. **Fonctionne-t-il sans internet ?** Pour son travail essentiel, il le devrait, toujours.
2. **Les sauvegardes se font-elles sans que personne n’y pense, et quelqu’un est-il prévenu quand elles s’arrêtent ?**
3. **Une mise à jour peut-elle laisser les données à moitié modifiées ?** Cela ne devrait pas être possible.
4. **Le bouton de restauration est-il sûr ?** Vérifié d’abord, réversible, et jamais partiel.

Réglez ces quatre points, et internet devient ce qu’il devrait être pour une entreprise comme celle-ci : utile quand il est là, et jamais un point de défaillance unique.

*Djalil Location est construite avec Electron, Vue 3, TypeScript et SQLite. L’[étude de cas](/fr/work/djalil-location) montre les écrans, et [comment nous avons supprimé la double réservation](/fr/blog/double-booking-offline-first) détaille ses règles de réservation. Si votre entreprise a besoin d’un logiciel qui continue de fonctionner quand la connexion s’arrête, [parlez-nous-en](/fr/contact).*
