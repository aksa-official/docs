---
title: Focus Timer
tab: examples
group: Productivity
order: 54
pitch: A pomodoro timer (15, 25 or 50 minutes plus a break) that counts focused minutes and sessions per day.
generated: true
---

| Property | Value |
|---|---|
| Id | `focus-timer` |
| Category | Productivity |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin` |
| Network | None |

## What It Teaches

A timer that counts a day's focus and levels up by days.

## How It Uses The Loop

The app calls the shared Loop with these options. A round advances only when a unit is finished. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, { unit: "Day", oncePerDay: true, names: ["Spark", "Kindle", "Ember", "Flame", "Glow", "Beacon", "Lighthouse", "Sunrise"], seed: loopSeed });
```

## The Action It Is Built For

The app is made for an Action like “focus for 25 minutes” in a Room named “Deep work”, with a minimum of 25 minutes on the page.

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
