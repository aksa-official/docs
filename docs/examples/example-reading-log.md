---
title: Reading Log
tab: examples
group: Mind
order: 99
pitch: Track the book you are reading: pages per day against a target, progress, finish estimate and a list of finished books.
generated: true
---

| Property | Value |
|---|---|
| Id | `reading-log` |
| Category | Mind |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin` |
| Network | None |

## What It Teaches

Progress against a target over a long task, plus a list of finished items.

## How It Uses The Loop

The app calls the shared Loop with these options. A round advances only when a unit is finished. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, { unit: "Day", oncePerDay: true, names: ["Page", "Chapter", "Bookmark", "Margin", "Volume", "Shelf", "Library", "Archive"], seed: loopSeed });
```

## The Action It Is Built For

The app is made for an Action like “read 10 pages” in a Room named “Reading club”, with a minimum of 10 minutes on the page.

## Bridge Methods It Declares

- [`actions.checkIn`](/docs/mini-apps/bridge/actions-checkin)
- [`clipboard.write`](/docs/mini-apps/bridge/clipboard-write)
- [`context.get`](/docs/mini-apps/bridge/context-get)
- [`permissions.request`](/docs/mini-apps/bridge/permissions-request)
- [`share.open`](/docs/mini-apps/bridge/share-open)
- [`storage.get`](/docs/mini-apps/bridge/storage-get)
- [`storage.remove`](/docs/mini-apps/bridge/storage-remove)
- [`storage.set`](/docs/mini-apps/bridge/storage-set)
- [`ui.close`](/docs/mini-apps/bridge/ui-close)

## Related

- [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable)
- [Build Your First App](/docs/mini-apps/guides/build-your-first-app)
- [Examples Overview](/docs/mini-apps/examples/examples-overview)
