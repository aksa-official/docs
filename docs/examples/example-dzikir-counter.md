---
title: Dzikir Counter
tab: examples
group: Faith
order: 13
pitch: A big tap counter for dzikir: the after-sholat set (Subhanallah 33, Alhamdulillah 33, Allahu Akbar 34) or a free count, with a daily total.
generated: true
---

| Property | Value |
|---|---|
| Id | `dzikir-counter` |
| Category | Faith |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin` |
| Network | None |

## What It Teaches

The Dzikir Counter starter app shows how to build a large-target tap counter with structured programs (for example, Subhanallah 33, Alhamdulillah 33, Allahu Akbar 34) alongside a free-count mode and daily total.

## How It Uses The Loop

A round advances only when a complete set is finished, never on a single tap or app open. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, { unit: "Set", seed: legacySets });
```

| Mode | Target Per Set | Advances Loop? |
|---|---|---|
| After-sholat set | 33 + 33 + 34 (100 total) | Yes, on completing all three phrases |
| Free count | User-defined | Yes, when the user taps Finish Set |

> [!CHECKPOINT] Touch Targets & Accidental Taps
> Use a full-width tap zone with a small undo/reset control separated from the main counter so users never lose a count mid-set.

## The Action It Is Built For

The app is made for an Action like “dzikir after sholat” in a Room named “Dzikir pagi petang”, with a minimum of 2 minutes on the page.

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
