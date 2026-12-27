---
title: Daily Steps
tab: examples
group: Health
order: 32
pitch: Today's steps against a daily target. Inside Aksa it reads steps from Apple Health / Health Connect (read only); elsewhere you type them in.
generated: true
---

Daily Steps tracks today's step count against a daily goal. Inside Aksa it reads steps from Apple Health or Health Connect (read-only); when health access is unavailable or denied, it gracefully falls back to manual entry.

| Property | Value |
|---|---|
| Id | `daily-steps` |
| Category | Health |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin`, `health.read` (Aksa app only, not open to developer apps yet) |
| Network | None |

> [!WARNING] Restricted Scope
> `health.read` is currently reserved for first-party Aksa apps and is rejected with `scope_not_open` for third-party developer submissions. Always build a manual-input fallback when prototyping health trackers.

## What It Teaches

- Requesting optional health data with [`health.read`](/docs/mini-apps/bridge/health-read) and handling `4200` (unavailable) or `4001` (denied) without blocking the user.
- Comparing today's progress against a configurable daily target.
- Recording daily completion with a repeatable Loop and [`actions.checkIn`](/docs/mini-apps/bridge/actions-checkin).

## How It Uses The Loop

The app uses the shared `AksaMini.loop` helper with `oncePerDay: true` so a round advances once per completed day. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, {
  unit: "Day",
  oncePerDay: true,
  names: ["Step", "Stride", "Pace", "Trail", "Path", "Ridge", "Summit", "Horizon"],
  seed: loopSeed
});
```

## Example Bridge Call With Fallback

```js
async function loadTodaySteps() {
  try {
    const res = await window.aksa.request("health.read", { metric: "steps", range: "today" });
    return { steps: res.value, source: "health" };
  } catch (err) {
    // 4001 (denied), 4200 (unavailable), or no_host -> let the user type steps manually
    return { steps: 0, source: "manual" };
  }
}
```

## The Action It Is Built For

This app pairs with an Action such as **"walk 8,000 steps"** in a Room named **"Daily steps"**, with a minimum duration of 1 minute on the page.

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
