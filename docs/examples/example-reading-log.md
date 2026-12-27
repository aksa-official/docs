---
title: Reading Log
tab: examples
group: Mind
order: 99
pitch: Track the book you are reading: pages per day against a target, progress, finish estimate and a list of finished books.
generated: true
---

Reading Log helps users track the book they are currently reading — logging daily pages against a target, estimating a finish date, and archiving completed books locally via the Bridge.

| Property | Value |
|---|---|
| Id | `reading-log` |
| Category | Mind |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin` |
| Network | None |

## What It Teaches

- Tracking incremental progress against a long-running target (pages read vs. total pages).
- Storing structured history (current book and finished book list) with [`storage.get`](/docs/mini-apps/bridge/storage-get) and [`storage.set`](/docs/mini-apps/bridge/storage-set).
- Advancing a repeatable daily Loop when the user logs their daily reading goal.

## How It Uses The Loop

The app uses the shared `AksaMini.loop` helper with `oncePerDay: true` so a round advances once per completed day. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, {
  unit: "Day",
  oncePerDay: true,
  names: ["Page", "Chapter", "Bookmark", "Margin", "Volume", "Shelf", "Library", "Archive"],
  seed: loopSeed
});
```

## Example Storage Shape

```json
{
  "currentBook": {
    "title": "Deep Work",
    "pagesRead": 120,
    "totalPages": 304,
    "dailyTarget": 10
  },
  "finished": [
    { "title": "Atomic Habits", "finishedAt": "2026-10-12" }
  ]
}
```

## The Action It Is Built For

This app pairs with an Action such as **"read 10 pages"** in a Room named **"Reading club"**, with a minimum duration of 10 minutes on the page.

> [!NOTE] Offline First
> Reading Log requires no network access (`data.network: "none"`). All progress and finished-book history live in Bridge storage.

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
