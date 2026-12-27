---
title: Water Intake
tab: examples
group: Health
order: 43
pitch: Count glasses of water against a daily target, with a 7-day chart and a target streak.
generated: true
---

| Property | Value |
|---|---|
| Id | `water-intake` |
| Category | Health |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin` |
| Network | None |

## What It Teaches

The Water Intake starter app is the simplest counter-against-a-daily-target pattern in Aksa. It tracks glasses logged today, renders a 7-day bar chart, and advances a daily loop round only once the target is met.

## How It Uses The Loop

The app calls the shared Loop with `oncePerDay: true` so logging extra glasses on the same day never inflates the user's level. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, {
  unit: "Day",
  oncePerDay: true,
  names: ["Sip", "Trickle", "Brook", "Stream", "Current", "River", "Delta", "Ocean"],
  seed: loopSeed
});
```

> [!NOTE] Storage Shape
> Store today's count alongside a 7-day history map keyed by local date (`YYYY-MM-DD`) so the chart renders immediately on open without network calls.

```json
{
  "target": 8,
  "days": {
    "2026-04-19": 6,
    "2026-04-20": 8
  }
}
```

## The Action It Is Built For

The app is made for an Action like “drink 8 glasses of water” in a Room named “Hydration”, with a minimum of 1 minute on the page.

```json manifest.json
{
  "action": {
    "title": "Drink 8 glasses of water",
    "minMinutes": 1,
    "proof": "mini_app"
  },
  "data": { "network": "none" }
}
```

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
