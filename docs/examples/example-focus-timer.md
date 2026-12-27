---
title: Focus Timer
tab: examples
group: Productivity
order: 54
pitch: A pomodoro timer (15, 25 or 50 minutes plus a break) that counts focused minutes and sessions per day.
generated: true
---

Focus Timer is a Pomodoro-style session timer (15, 25, or 50 minutes plus a break) that tracks focused minutes and daily sessions inside a single self-contained `index.html`.

| Property | Value |
|---|---|
| Id | `focus-timer` |
| Category | Productivity |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin` |
| Network | None |

## What It Teaches

- Building a countdown timer that records completed focus minutes for the current day.
- Advancing a repeatable daily Loop only after a full focus session completes.
- Submitting a check-in via [`actions.checkIn`](/docs/mini-apps/bridge/actions-checkin) when the user reaches their session goal.

## How It Uses The Loop

The app uses the shared `AksaMini.loop` helper with `oncePerDay: true` so a round advances once per completed day. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, {
  unit: "Day",
  oncePerDay: true,
  names: ["Spark", "Kindle", "Ember", "Flame", "Glow", "Beacon", "Lighthouse", "Sunrise"],
  seed: loopSeed
});
```

## Example Manifest

```json
{
  "id": "focus-timer",
  "name": "Focus Timer",
  "version": "1.1.0",
  "ageRating": 4,
  "category": "productivity",
  "scopes": ["actions.checkin"],
  "data": { "network": "none" }
}
```

## The Action It Is Built For

This app pairs with an Action such as **"focus for 25 minutes"** in a Room named **"Deep work"**, with a minimum duration of 25 minutes on the page.

> [!NOTE] Standalone Preview
> When opened in a regular browser outside Aksa, `AksaMini.mode()` returns `"standalone"` and completed sessions persist in browser `localStorage` so you can test the full timer loop locally.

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
