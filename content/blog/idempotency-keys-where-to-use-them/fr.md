---
title: 'Clés d’idempotence : faire tenir « une seule fois » sur un réseau instable, et où en avoir besoin'
description: 'Le serveur peut terminer le travail et la réponse se perdre quand même. Une clé d’idempotence transforme une nouvelle tentative en question sans risque. Ce que c’est, comment la construire, où l’utiliser.'
metaTitle: 'Clés d’idempotence : où en avez-vous besoin'
metaDescription: 'Le serveur termine, la réponse se perd, le client réessaie. Une clé d’idempotence rend ce nouvel essai sûr. Comment la construire, et où l’utiliser.'
date: 2026-12-09
author: 'Hatem Telli'
authorUrl: 'https://portfolio-khaki-eta-eqr8dhxgsg.vercel.app/fr'
---

Un client appuie sur « Payer ». La roue tourne, la connexion coupe dans l’ascenseur, et l’application affiche une erreur. Il appuie de nouveau sur « Payer ». Deux débits.

Le diagnostic tentant est « la première requête a échoué ». Ce n’est pas le cas. Le serveur l’a reçue, a débité la carte et a renvoyé un succès qui n’est jamais arrivé jusqu’au téléphone. Du côté du téléphone, une requête qui a échoué et une requête qui a réussi mais dont la réponse s’est perdue se ressemblent trait pour trait : pas de réponse. Et ce trou existe dans tout système qui passe par un réseau, aussi bon que soit votre code.

On ne règle donc pas « faire en sorte que ça n’arrive qu’une fois » en étant prudent côté client. Il faut un contrat entre le client et le serveur, et ce contrat porte d’ordinaire le nom de **clé d’idempotence**.

## Ce qu’est une clé d’idempotence

Une opération est *idempotente* quand la faire deux fois a le même effet que la faire une fois. Lire un enregistrement est naturellement idempotent. « Définir l’adresse de livraison à X » aussi. « Débiter 2 500 DZD » ou « créer une commande » ne le sont pas : chaque appel recommence.

Une clé d’idempotence fait se comporter une opération non idempotente comme si elle l’était :

1. Le client génère une clé unique, une fois par **intention** (ce paiement, cette commande), et non une fois par tentative.
2. Il envoie la clé avec la requête, en général dans un en-tête `Idempotency-Key`. Stripe a popularisé la convention, et l’IETF en a fait un projet de norme pour les API HTTP.
3. Le serveur garde en mémoire chaque clé reçue, avec son résultat. Si la même clé revient, il ne refait pas le travail : il renvoie le résultat déjà produit.

La nouvelle tentative après une réponse perdue devient alors inoffensive. Le téléphone redemande avec la même clé, et le serveur répond « c’est déjà fait, voici le reçu ».

## Comment le serveur doit se comporter

La plupart des implémentations défaillantes réussissent le cas nominal et ratent l’une des quatre autres lignes :

| Le serveur reçoit | Il doit |
| --- | --- |
| Une clé jamais vue | Faire le travail, et enregistrer la clé avec son résultat **dans la même transaction** que le travail |
| Une clé connue, même requête, terminée | Renvoyer le résultat enregistré, sans rien refaire |
| Une clé connue, même requête, encore en cours | Répondre `409 Conflict` (« encore en cours, réessayez dans un instant »), sans lancer une seconde exécution |
| Une clé connue, requête **différente** | La refuser (`422`) : le client a réutilisé une clé pour autre chose, et ce bug mérite d’être visible |
| Une clé plus ancienne que la durée de conservation | La traiter comme nouvelle ; garder les clés assez longtemps pour couvrir toutes les tentatives (Stripe les garde 24 heures) |

Deux détails font toute la différence.

**Réserver la clé avec une contrainte d’unicité, pas avec une recherche.** « Vérifier si la clé existe, puis l’insérer » laisse un intervalle entre la vérification et l’insertion, et deux requêtes en double arrivées ensemble passent toutes deux la vérification. Une clé primaire sur la table des clés, et une insertion qu’une seule des deux peut gagner, referment cet intervalle. C’est la même leçon que dans notre [article sur la double réservation](/fr/blog/double-booking-offline-first) : une règle qu’on peut prendre de vitesse doit vivre là où se fait l’écriture.

**Enregistrer une empreinte de la requête.** Un hachage de la méthode, du chemin et du corps, stocké avec la clé. Sans elle, un bug client qui réutilise une clé pour un autre paiement recevrait discrètement le reçu du premier.

Voici une esquisse compacte en TypeScript et PostgreSQL. C’est une esquisse et non une bibliothèque, mais chaque ligne répond à l’une des lignes du tableau :

```sql
create table idempotency_keys (
  scope       text        not null,  -- le compte ou l'utilisateur auquel la clé appartient
  key         text        not null,
  fingerprint text        not null,  -- hachage de la méthode, du chemin et du corps
  status      text        not null default 'in_progress',
  response    jsonb,
  created_at  timestamptz not null default now(),
  primary key (scope, key)
);
```

```ts
async function once(req, res, work) {
  const key = req.get('Idempotency-Key');
  if (!key) return res.status(400).json({ error: 'Idempotency-Key header required' });
  const scope = req.user.id;
  const fingerprint = sha256(`${req.method} ${req.path} ${canonicalJson(req.body)}`);

  // Réserver la clé. Grâce à la clé primaire, une seule requête peut gagner.
  const claim = await db.query(
    `insert into idempotency_keys (scope, key, fingerprint)
     values ($1, $2, $3) on conflict do nothing returning key`,
    [scope, key, fingerprint],
  );

  if (claim.rowCount === 0) {
    const { rows: [seen] } = await db.query(
      `select fingerprint, status, response from idempotency_keys
        where scope = $1 and key = $2`,
      [scope, key],
    );
    if (seen.fingerprint !== fingerprint) return res.status(422).json({ error: 'Key reused for a different request' });
    if (seen.status === 'in_progress') return res.status(409).json({ error: 'Still in progress' });
    return res.status(seen.response.status).json(seen.response.body); // la réponse d'origine
  }

  try {
    // Le travail et le résultat enregistré sont validés ensemble, ou pas du tout.
    const result = await db.transaction(async (tx) => {
      const out = await work(tx);
      await tx.query(
        `update idempotency_keys set status = 'completed', response = $3
          where scope = $1 and key = $2`,
        [scope, key, out],
      );
      return out;
    });
    res.status(result.status).json(result.body);
  } catch (err) {
    // Rien n'a été validé : on libère la clé pour que le client puisse réessayer.
    await db.query('delete from idempotency_keys where scope = $1 and key = $2', [scope, key]);
    throw err;
  }
}
```

L’esquisse vous laisse deux choses. Si le processus meurt entre la réservation de la clé et la fin du travail, la ligne reste `in_progress` : décidez combien de temps cela peut durer avant qu’une nouvelle tentative prenne le relais. Et si `work` appelle un autre service, comme un prestataire de paiement, transmettez-lui une clé à lui aussi. Votre propre clé ne vaut que les garanties de tout ce qui se trouve derrière elle.

## Comment le client doit se comporter

Le côté serveur n’est que la moitié du contrat. L’autre moitié se joue sur le téléphone ou dans le navigateur :

- **Une clé par intention, créée avant la première tentative.** Générez-la quand l’utilisateur s’engage (il appuie sur « Payer », il envoie le formulaire) et réutilisez-la pour chaque nouvelle tentative de cette action. Une clé générée à chaque tentative ne protège rien.
- **Conservez la clé entre deux redémarrages.** Si l’application est fermée pendant l’attente, la tentative après relance doit porter la même clé. Stockez-la avec l’opération en attente.
- **Désactivez les nouvelles tentatives aveugles pour les écritures.** Beaucoup de clients HTTP et de middlewares relancent automatiquement les requêtes échouées. Pour une écriture sans clé, c’est exactement ainsi que naissent les doublons.
- **Après une réponse perdue, demandez avant de renvoyer.** Si le backend gère les clés, une nouvelle tentative avec la même clé est sans risque. S’il propose un point d’accès de statut, il peut être encore mieux de *consulter* ce qui s’est passé et de ne jamais renvoyer du tout.

C’est autour de cette dernière approche qu’est construit notre paquet open source [`operation_recovery`](https://pub.dev/packages/operation_recovery), créé par [Hachem Djefafla](https://hachem-djefafla.netlify.app/). Il enregistre une opération avec sa clé d’idempotence et l’empreinte de sa requête avant de l’envoyer, l’envoie **une seule fois**, et si le résultat est incertain, il ne renvoie jamais l’écriture automatiquement. Il lève l’incertitude en consultant le statut de l’opération sur le backend, avec un nombre limité d’essais, et il survit à la fermeture de l’application entre-temps. Sa démonstration de réponse perdue reprend le scénario du début de cet article : un seul envoi, un seul effet sur le backend, et une seule consultation qui découvre que l’opération a réussi.

## Où vous en avez besoin

C’est la partie pratique. Si une opération a un effet en dehors de votre base de données, coûte de l’argent, ou vous mettrait dans l’embarras en se produisant deux fois, elle a besoin d’une clé.

| Où | Ce qui se passe sans clé | Ce qui sert de clé |
| --- | --- | --- |
| **Paiements, remboursements, virements, reversements** | Doubles débits, doubles remboursements | Une clé par intention de paiement, créée au passage en caisse |
| **Création de commandes et de réservations** | Deux commandes identiques pour un double appui | Une clé par passage en caisse ou formulaire de réservation |
| **Formulaires à effets** (inscription, code promo, envoi de message) | Deux comptes, un code utilisé deux fois, un message envoyé deux fois | Une clé par envoi de formulaire |
| **Webhooks que vous recevez** | Le fournisseur redélivre un événement et vous honorez la commande deux fois | L’identifiant d’événement du fournisseur |
| **Files d’attente et tâches de fond** | La plupart des files livrent « au moins une fois » ; une tâche s’exécute deux fois après un plantage | L’identifiant de la tâche ou du message |
| **Synchronisation hors ligne des applications mobiles** | Les actions en attente rejouées à la reconnexion créent des doublons | Une clé enregistrée avec chaque action en attente |
| **E-mails, SMS et notifications que vous envoyez** | Le client reçoit trois fois le même reçu | L’identifiant de l’événement déclencheur |
| **Appels de votre backend vers d’autres API** | Votre nouvelle tentative devient leur doublon | Une clé dérivée de l’identifiant de votre propre opération |

Notez la différence avec le problème de double réservation. La règle de chevauchement de cet article empêche **deux réservations différentes** de prendre la même voiture. Une clé d’idempotence empêche **la même réservation** d’être créée deux fois. Un système de réservation a besoin des deux, et elles échouent de façons différentes.

## Où vous n’en avez pas besoin

Pas besoin de clé pour les opérations déjà idempotentes : lire des données, remplacer une ressource par une version complète (`PUT`), ou supprimer un élément par son identifiant. Les exécuter deux fois laisse le système dans le même état. Y ajouter des clés n’ajoute que du stockage.

Pas besoin non plus là où un identifiant naturel unique existe déjà et où la base de données l’impose. Un numéro de facture sous contrainte d’unicité est une clé d’idempotence qui ne dit pas son nom.

## En bref

- Une requête échouée et une réponse perdue se ressemblent côté client : « une seule fois » doit donc se convenir avec le serveur.
- Le client crée une clé par intention et la garde d’une tentative et d’un redémarrage à l’autre.
- Le serveur réserve la clé avec une contrainte d’unicité, enregistre le résultat dans la même transaction que le travail, et vérifie qu’une clé réutilisée correspond bien à la même requête.
- Utilisez-en une partout où un doublon coûte de l’argent, de la confiance ou une seconde excuse.

*Si votre application prend des paiements, des réservations ou des commandes sur des réseaux mobiles, cela vaut la peine d’être vérifié avant que cela ne vous coûte. [Parlez-nous de votre système](/fr/contact). À lire aussi : [comment nous avons supprimé la double réservation](/fr/blog/double-booking-offline-first), et le domaine « Execution & Recovery » dans l’article de Hachem Djefafla [Before you write a line of Flutter](/en/blog/before-you-write-a-line-of-flutter) (en anglais).*
