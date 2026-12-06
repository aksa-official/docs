---
title: Daily Puzzle
tab: examples
group: Learning
order: 71
pitch: Quick rounds of Mini Sudoku, chess and number puzzles. Each solved puzzle unlocks the next, and the puzzles get harder as you level up.
generated: true
---

| Property | Value |
|---|---|
| Id | `daily-puzzle` |
| Category | Learning |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin` |
| Network | None |

## What It Teaches

Content with difficulty that rises with level, and hand-off to a linked Action.

## How It Uses The Loop

The app calls the shared Loop with these options. A round advances only when a unit is finished. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, {unit:"Puzzle",seed:function(){return state.done.length;}});
```

## The Action It Is Built For

The app is made for an Action like “solve a daily puzzle” in a Room named “Daily Puzzle”, with a minimum of 1 minute on the page.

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
