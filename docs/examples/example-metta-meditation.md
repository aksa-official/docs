---
title: Metta Meditation
tab: examples
group: Faith
order: 17
pitch: Buddhist mindfulness meditation timer, loving-kindness (Metta Bhavana) contemplation, and sacred chanting counter.
generated: true
---

Metta Meditation combines a calm sitting timer with a guided loving-kindness (Metta Bhavana) contemplation sequence and chanting counter. It rotates cleanly across six contemplation targets—each with five wording variations—so daily sittings stay fresh without external content fetches.

| Property | Value |
|---|---|
| Id | `metta-meditation` |
| Category | Faith |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin` |
| Network | None |

## What It Teaches

- **Rotating contemplation prompts:** Cycle across 6 targets × 5 wordings (30 unique prompts) per sitting.
- **Calm, distraction-free timing:** Keep the timer readable in both light and dark themes.
- **Manual fallback:** Allow a user to complete a sitting even when launched standalone outside an Action.

## How It Uses The Loop

The app calls the shared Loop with these options. A round advances only when a sitting is finished. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, { unit: "Sitting", seed: legacyDays });
```

### Rotating Target Sequence

| Stage | Target | Example Focus |
| --- | --- | --- |
| 1 | Self | Wish peace and ease for yourself |
| 2 | Dear friend | Hold a loved one in mind |
| 3 | Neutral person | Extend kindness to someone you pass daily |
| 4 | Difficult person | Soften tension with steady goodwill |
| 5 | Community | Include neighbors and coworkers |
| 6 | All beings | Widen awareness without boundary |

> [!NOTE] Standalone Mode
> When `context.get` returns no `actionId`, hide the check-in button and show the completed sitting summary locally.

## The Action It Is Built For

The app is made for an Action like “practice mindful meditation” in a Room named “Metta Meditation”, with a minimum of 10 minutes on the page.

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
