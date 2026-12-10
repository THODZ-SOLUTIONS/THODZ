---
title: 'Building a desktop app for a business whose internet cannot be trusted'
description: 'When the connection drops, the counter still has to work. What it took to make an offline Windows app safe to run for years: the database, the backups, the updates, and the day something goes wrong.'
metaTitle: 'An offline desktop app for unreliable internet'
metaDescription: 'When the connection drops, the counter still has to work. Database, encrypted backups, safe updates and recovery in an offline Windows app built to last.'
date: 2026-12-10
author: 'Hatem Telli'
authorUrl: 'https://portfolio-khaki-eta-eqr8dhxgsg.vercel.app/en'
---

A car rental agency does most of its business at a counter, face to face. A customer is standing there, and the question "is this car free on Thursday?" needs an answer now. If the answer depends on a website, then on the days the connection drops, and there are such days, the agency is closed for business while the customer waits.

That was the starting point for [Djalil Location](/en/work/djalil-location), the app we built to run a rental agency: its fleet, clients, bookings, availability and printed contracts. We built it as a Windows desktop app that works fully offline, and the internet is only used for two things that can wait: backups and updates.

"Offline" sounds like a simplification. It is not. When there is no server, everything a server team would normally handle, such as backups, upgrades and recovery, has to happen on one PC, without a technician, and without ever risking the data. This post is about that part.

## Why desktop, and why a local database

A web app would have been the default choice. It was the wrong one here, for three reasons:

- **It has to work when the connection does not.** Bookings, availability and contracts are needed at the counter, every time.
- **It is one office.** One owner, one PC. There is no need for a server to share data between branches.
- **The owner owns the data.** Everything lives on the owner's machine, and leaves it only encrypted.

So the data lives in **SQLite**, a database stored as a single file on the PC, with the app built on Electron, Vue 3 and TypeScript. SQLite is fast, needs no installation, and has been trusted for decades on billions of devices. Two settings matter from day one: write-ahead logging, so reading never blocks writing, and foreign keys enforced, so a booking can never point to a car that does not exist.

One more rule is enforced at startup: **only one copy of the app may run at a time.** Two copies writing to the same database file is the kind of problem that never shows in testing and always shows in real life, when the owner double-clicks the icon twice. A second launch simply brings the open window to the front.

## Backups that happen without anyone remembering

In an office with no IT department, a backup that depends on someone remembering does not exist. So backups happen on their own:

- **A local copy every time the app starts**, and another one **every evening at 20:00**. If the PC was off at 20:00, the copy is made as soon as the app is open again after that time.
- **The last 14 local copies are kept.** Older ones are deleted, so the disk never fills up.
- **Each copy is taken with SQLite's own backup feature**, which makes a consistent copy while the app keeps running. Copying the database file directly, while it is in use, is the classic way to end up with a backup that will not open.

A local copy protects against mistakes. It does not protect against a stolen laptop, a dead disk or a fire. So there is a second layer.

## Encrypted copies in the cloud, when the internet allows

Once a day, the app uploads a copy to cloud storage the agency owns, on any provider that speaks the S3 protocol, such as Cloudflare R2 or Backblaze B2.

- **It is encrypted before it leaves the PC.** The copy is compressed and encrypted with AES-256-GCM, with a key derived from a backup passphrase. The storage provider only ever sees unreadable data.
- **The secrets are protected by Windows.** The passphrase and the storage access key are stored encrypted with Windows' own data protection, tied to the owner's Windows account, rather than in a plain settings file.
- **It keeps a history, not just the latest copy.** One copy per day, kept for 30 days, plus the first copy of each month, kept for 12 months. A mistake noticed three weeks later can still be undone.
- **No internet is not an error.** If the upload fails, it is marked as pending and retried every few minutes until it goes through. If no cloud copy has succeeded for three days, the app says so in its settings, because a backup that has quietly stopped is worse than one that never existed: everyone believes it is there.

## Restoring must be safe too

A restore is the most dangerous button in the app: it replaces everything. So it is built to never make things worse:

1. The backup file is decrypted and checked first: is it really a SQLite database, and does it contain the tables the app expects? A wrong or damaged file is refused before it touches anything.
2. **A copy of the current state is taken first**, so a restore can itself be undone.
3. The restored file is not swapped in while the app is using the database. It is staged, the app restarts, and the swap happens before the database opens. No moment exists where half of the data is old and half is new.

## Updates that cannot break the data

An app that runs for years needs updates, and every update that changes the database structure is a moment of risk. On a server, a developer would watch that migration. Here, it runs on the owner's PC, at an hour nobody chose.

So each update is protected the same way:

- **Before changing the database, the app copies it.** If there is real data to protect, a copy is written to the backups folder first.
- **If the change fails, the copy is put back**, and the app shows a clear message and stops. It never opens a database that was half changed. The message says the data is intact, and the log tells us what happened.
- **The owner decides when to install.** The app checks for updates when it starts and every six hours, downloads them in the background, then offers "restart to update". It never installs by itself on closing, so a backup always runs first, and an update never interrupts a customer at the counter.
- **No administrator rights needed.** The app installs for the current Windows user, so updating it does not need someone with an admin password.
- **No internet is, again, not an error.** A failed check is logged and tried again at the next one.

## The things you only think of later

A few details that came from thinking about the PC rather than the code:

- **The app locks itself** after a chosen idle time, and immediately when Windows locks or goes to sleep. The counter PC is often in a shared space.
- **Every request inside the app is checked.** Each one is validated before it reaches the database, and refused if the app is locked, so a bug in the screen cannot write bad data.
- **Logs stay on the PC.** Errors are written to a local log file with a size limit. Nothing is sent anywhere, and the log is there when support needs it.
- **Uninstalling keeps the data.** Removing the app does not touch the database or the backups, and reinstalling it opens the same data.

## What we test

The guarantees above only count if something checks them. The project runs 81 unit tests on every change, covering the booking rules, availability, backups, migrations and the storage upload, and an end-to-end test that drives the owner's full journey on the installed app, not just the development version.

## The general version

Most of this applies to any software that runs where nobody can look after it: a point-of-sale app, a clinic's patient file, a workshop's job tracker. Four questions decide whether it survives its first years:

1. **Does it work with no internet?** For the core job, it should, always.
2. **Do backups happen without anyone remembering, and does someone hear about it when they stop?**
3. **Can an update ever leave the data half changed?** It should not be possible.
4. **Is a restore safe to press?** Checked first, reversible, and never partial.

Get these right, and the internet becomes what it should be for a business like this one: useful when it is there, and not a single point of failure.

*Djalil Location is built with Electron, Vue 3, TypeScript and SQLite. The [case study](/en/work/djalil-location) shows the screens, and [how we stopped double-booking](/en/blog/double-booking-offline-first) covers its booking rules. If your business needs software that keeps working when the connection does not, [tell us about it](/en/contact).*
