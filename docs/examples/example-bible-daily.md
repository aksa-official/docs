---
title: Bible Daily
tab: examples
group: Faith
order: 10
pitch: Walk through the Gospel of John one verse at a time with a chapter tracker and personal prayer reflection journal for Christian & Catholic believers.
generated: true
---

Bible Daily guides readers sequentially through the Gospel of John—one verse per session—paired with a chapter progress tracker and a private prayer reflection journal. It runs completely offline using `AksaMini.loop` and persists reading progress and notes with `storage.*`.

| Property | Value |
|---|---|
| Id | `bible-daily` |
| Category | Faith |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin` |
| Network | None |

## What It Teaches

- **Non-repeating progression:** Walk linearly through a multi-chapter book without resetting to verse 1.
- **Paired reflection state:** Store a personal journal note alongside each completed verse.
- **Offline-first reading:** Zero network calls or external API dependencies.

## How It Uses The Loop

The app calls the shared Loop with these options. A round advances only when a verse is marked complete. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, { unit: "Verse", seed: legacyDays });
```

### Example Storage Shape

```json
{
  "book": "John",
  "chapter": 1,
  "verse": 5,
  "completedCount": 4,
  "reflections": {
    "1:5": "Light shines in the darkness, and the darkness has not overcome it."
  }
}
```

> [!CHECKPOINT] Keep Reflections Private
> Prayer reflections are personal content. Never send journal text to external servers or log it in analytics events.

## The Action It Is Built For

The app is made for an Action like “read daily scripture” in a Room named “Daily Bible”, with a minimum of 5 minutes on the page.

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
