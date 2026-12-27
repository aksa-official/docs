---
title: Daily Steps
tab: examples
group: Health
order: 32
pitch: Today's steps against a daily target. Inside Aksa it reads steps from Apple Health / Health Connect (read only); elsewhere you type them in.
generated: true
---

| Property | Value |
|---|---|
| Id | `daily-steps` |
| Category | Health |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin`, `health.read` (Aksa app only, not open to developer apps yet) |
| Network | None |

## What It Teaches

A target app that reads health data when the host offers it and accepts typed input elsewhere.

## How It Uses The Loop

The app calls the shared Loop with these options. A round advances only when a unit is finished. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, { unit: "Day", oncePerDay: true, names: ["Step", "Stride", "Pace", "Trail", "Path", "Ridge", "Summit", "Horizon"], seed: loopSeed });
```

## The Action It Is Built For

The app is made for an Action like “walk 8,000 steps” in a Room named “Daily steps”, with a minimum of 1 minute on the page.

## Bridge Methods It Declares

- [`actions.checkIn`](/docs/mini-apps/bridge/actions-checkin)
- [`clipboard.write`](/docs/mini-apps/bridge/clipboard-write)
- [`context.get`](/docs/mini-apps/bridge/context-get)
- [`health.read`](/docs/mini-apps/bridge/health-read)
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
