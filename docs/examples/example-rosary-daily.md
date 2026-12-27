---
title: Rosary Daily
tab: examples
group: Faith
order: 20
pitch: Guided Catholic rosary prayer bead counter that walks the 20 mysteries in traditional order, one decade at a time, with scripture, decade tracking, and haptic clicks.
generated: true
---

Rosary Daily walks through all 20 Catholic mysteries in traditional order—one decade at a time—with accompanying scripture prompts, bead progress tracking, and tactile click feedback. It demonstrates how to organize a finite 20-unit cycle that resumes cleanly across sessions.

| Property | Value |
|---|---|
| Id | `rosary-daily` |
| Category | Faith |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin` |
| Network | None |

## What It Teaches

- **20-unit ordered cycle:** Advance through Joyful, Luminous, Sorrowful, and Glorious decades in sequence.
- **Persistent decade state:** Save the active mystery and bead position after every tap with `storage.set`.
- **Check-in on completion:** Trigger `actions.checkIn` when the target decade session finishes.

## How It Uses The Loop

The app calls the shared Loop with these options. A round advances only when a decade is finished. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, { unit: "Decade", seed: legacyDecades });
```

### Example Storage Shape

```json
{
  "mysterySet": "joyful",
  "decadeIndex": 3,
  "bead": 7,
  "completedDecades": 12
}
```

> [!NOTE] Check-In Timing
> Enable the check-in action only after at least one full decade is recorded so users do not accidentally submit an empty prayer session.

## The Action It Is Built For

The app is made for an Action like “pray the Holy Rosary” in a Room named “Daily Rosary”, with a minimum of 10 minutes on the page.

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
