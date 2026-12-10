---
title: 'Idempotency keys: how to make "do it once" survive a bad network, and where you need it'
description: 'The server can finish the work and the response can still get lost. An idempotency key turns a retry into a safe question. What it is, how to build it, and where it belongs.'
metaTitle: 'Idempotency keys, and where you need them'
metaDescription: 'The server finishes the work, the response gets lost, the client retries. An idempotency key makes that retry safe. How to build one, and where it belongs.'
date: 2026-12-09
author: 'Hatem Telli'
authorUrl: 'https://portfolio-khaki-eta-eqr8dhxgsg.vercel.app/en'
---

A customer taps "Pay". The spinner turns, the connection drops in a lift, and the app shows an error. They tap "Pay" again. Two charges.

The tempting diagnosis is "the first request failed". It did not. The server received it, charged the card, and sent back a success that never reached the phone. From the phone's side, a request that failed and a request that succeeded with a lost response look exactly the same: no answer. And that gap exists in every system that talks over a network, however good your code is.

So "make sure it only happens once" cannot be solved by being careful on the client. It needs a contract between the client and the server, and the usual name for that contract is an **idempotency key**.

## What an idempotency key is

An operation is *idempotent* when doing it twice has the same effect as doing it once. Reading a record is naturally idempotent. So is "set the delivery address to X". "Charge 2,500 DZD" and "create an order" are not: each call does it again.

An idempotency key makes a non-idempotent operation behave like one:

1. The client generates a unique key, once per **intent** (this payment, this order), not once per attempt.
2. It sends the key with the request, usually in an `Idempotency-Key` header. Stripe made the convention popular, and the IETF has turned it into a draft standard for HTTP APIs.
3. The server remembers each key it has seen, together with the result. If the same key arrives again, it does not repeat the work. It returns the result it already produced.

Now the retry after a lost response is harmless. The phone asks again with the same key, and the server answers "this already happened, here is the receipt".

## How the server should behave

Most broken implementations get the happy path right and one of the other four rows wrong:

| The server receives | It should |
| --- | --- |
| A key it has never seen | Do the work, and store the key with its result **in the same transaction** as the work itself |
| A known key, same request, finished | Return the stored result, without doing anything again |
| A known key, same request, still running | Answer `409 Conflict` ("still in progress, try again shortly"), not start a second copy |
| A known key, **different** request | Refuse it (`422`): the client reused a key for something else, which is a bug worth surfacing |
| A key older than the retention window | Treat it as new; keep keys long enough to outlast every retry (Stripe keeps them 24 hours) |

Two details make or break it.

**Claim the key with a unique constraint, not a lookup.** "Check whether the key exists, then insert it" has a gap between the check and the insert, and two duplicate requests arriving together both pass the check. A primary key on the stored keys, and an insert that only one of them can win, closes that gap. This is the same lesson as our [double-booking post](/en/blog/double-booking-offline-first): a rule that can be raced has to live where the write happens.

**Store a fingerprint of the request.** A hash of the method, the path and the body, saved with the key. Without it, a client bug that reuses a key for a different payment would quietly receive the first payment's receipt.

Here is a compact sketch in TypeScript and PostgreSQL. It is a sketch rather than a library, but every line is there for one of the rows above:

```sql
create table idempotency_keys (
  scope       text        not null,  -- the account or user the key belongs to
  key         text        not null,
  fingerprint text        not null,  -- hash of method, path and body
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

  // Claim the key. With the primary key in place, only one request can win.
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
    return res.status(seen.response.status).json(seen.response.body); // the original answer
  }

  try {
    // The work and the stored result commit together, or not at all.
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
    // Nothing was committed, so release the key and let the client retry.
    await db.query('delete from idempotency_keys where scope = $1 and key = $2', [scope, key]);
    throw err;
  }
}
```

Two things the sketch leaves to you. If the process dies between claiming the key and finishing, the row stays `in_progress`; decide how long that can last before a retry may take over. And if `work` calls another service, such as a payment provider, pass a key down to it too. Your own key is only as good as the guarantees of everything behind it.

## How the client should behave

The server side is half the contract. The other half is on the phone or in the browser:

- **One key per intent, created before the first attempt.** Generate it when the user commits to the action (taps "Pay", submits the form) and reuse it for every retry of that action. A key generated per attempt protects nothing.
- **Keep the key across restarts.** If the app is closed while waiting, the retry after relaunch must carry the same key. Store it with the pending operation.
- **Turn off blind retries for writes.** Many HTTP clients and middleware retry failed requests automatically. For a write without a key, that is precisely how duplicates are made.
- **After a lost response, ask before you resend.** If the backend supports keys, a retry with the same key is safe. If it offers a status endpoint, it can be even better to *look up* what happened and never resend at all.

That last approach is what our open-source package [`operation_recovery`](https://pub.dev/packages/operation_recovery), built by [Hachem Djefafla](https://hachem-djefafla.netlify.app/), is designed around. It records an operation with its idempotency key and request fingerprint before submitting it, submits it **once**, and if the outcome is uncertain, it never resends the write automatically. It resolves the uncertainty by looking up the operation's status on the backend, with bounded retries, and it survives the app being closed in between. Its lost-response demo is the scenario from the top of this post: exactly one submission, one effect on the backend, and one lookup that finds out it succeeded.

## Where you need one

This is the practical part. If an operation has an effect outside your database, costs money, or would embarrass you if it happened twice, it needs a key.

| Where | What goes wrong without a key | What to use as the key |
| --- | --- | --- |
| **Payments, refunds, transfers, payouts** | Double charges, double refunds | A key per payment intent, created at checkout |
| **Creating orders and bookings** | Two identical orders from one double-tap | A key per checkout or booking form |
| **Forms with side effects** (sign-up, applying a coupon, sending a message) | Two accounts, a coupon used twice, a message sent twice | A key per form submission |
| **Webhooks you receive** | A provider redelivers an event and you fulfil the order twice | The provider's event ID |
| **Queues and background jobs** | Most queues deliver "at least once"; a job runs twice after a crash | The job or message ID |
| **Offline sync in mobile apps** | Queued actions replayed after reconnecting create duplicates | A key stored with each queued action |
| **Emails, SMS and push notifications you send** | The customer receives the same receipt three times | The ID of the event that triggered it |
| **Calls from your backend to other APIs** | Your retry becomes their duplicate | A key derived from your own operation ID |

Note the difference from the double-booking problem. The overlap rule in that post stops **two different bookings** from taking the same car. An idempotency key stops **the same booking** from being created twice. A booking system needs both, and they fail in different ways.

## Where you do not

You do not need a key for operations that are already idempotent: reading data, replacing a resource with a full new version (`PUT`), or deleting something by its ID. Running them twice leaves the system in the same state. Adding keys there only adds storage.

You also do not need one where a natural unique ID already exists and the database enforces it. An invoice number with a unique constraint is an idempotency key in all but name.

## The short version

- A failed request and a lost response look the same from the client, so "do it once" must be agreed with the server.
- The client creates one key per intent and keeps it across retries and restarts.
- The server claims the key with a unique constraint, stores the result in the same transaction as the work, and checks that a reused key belongs to the same request.
- Use one anywhere a duplicate costs money, trust or a second apology.

*If your app takes payments, bookings or orders over mobile networks, this is worth checking before it costs you. [Tell us about your system](/en/contact). Related reading: [how we stopped double-booking](/en/blog/double-booking-offline-first), and the "Execution & Recovery" domain in Hachem Djefafla's [Before you write a line of Flutter](/en/blog/before-you-write-a-line-of-flutter).*
