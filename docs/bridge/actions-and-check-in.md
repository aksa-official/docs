---
title: Actions And Check-In
tab: bridge
group: Building With The Bridge
order: 3
pitch: How your app opens from an Action and how a check-in completes it.
---

A mini app does its work inside an **Action**. People pick your app when they create an Action, and your app is what they open when they do it.

## How An Action Opens Your App

1. A person creates an Action and taps the **`[Page]`** action type token.
2. In the **Choose Mini App** drawer they search or pick your app under **Suggested Mini Apps**. Aksa links your app and fills in the Action defaults you suggested in `manifest.json` (`action.title` and `action.minMinutes`).
3. When they open the Action, your app launches inside Aksa with the Action and Room context.

Call `context.get` to read that context. It returns `v`, `appId`, `userId` (`null` for now: `profile.basic` is not open yet), plus `actionId` and `roomId` when opened from an Action or Room. When `actionId` is present, do not ask the person to link an Action.

## Checking In

`actions.checkIn` posts a completion check-in to the Action's Room once the minimum minutes on the page have passed. It needs the `actions.checkin` scope (basic tier — any developer can use it).

```js
const ctx = await window.aksa.request({ method: "context.get" });
const res = await window.aksa.request({
  method: "actions.checkIn",
  params: {
    actionId: ctx.actionId,
    score: 8,
    summary: "8 glasses today",
  },
});
```

| Field | Type | Limit |
|---|---|---|
| `actionId` | `string` | Up to 128 characters (from `context.get`). |
| `roomId` | `string` | Up to 128 characters (defaults to the Action's Room). |
| `title` | `string` | Up to 120 characters. |
| `score` | `number` | Integer from `0` to `1,000,000` (clamped). |
| `summary` | `string` | Up to 280 characters shown on the Room check-in card. |
| `proofData` | `object` | Plain key/value metadata for your own proof details. |

If you embed [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js), `AksaMini.checkIn(options)` (alias `AksaMini.completeAction(options)`) wraps this call and falls back cleanly outside Aksa.

> [!NOTE] Time Is The Proof
> A mini app Action is proved by the time spent in the app. Set `action.minMinutes` (1 to 180) to match the real habit rather than picking 1 minute for everything.

## When There Is No Action

Outside Aksa, or when someone opens your app directly from a link or the [Public Catalog](/apps), `context.get` has no `actionId`. Keep the app useful on its own, and use `AksaMini.mountActionLink` if you want to let people paste an Action link once.

> [!CHECKPOINT] Checkpoint
> - You read `context.get` instead of asking for an Action link inside an Action.
> - `actions.checkIn` sends real fields (`actionId`, `summary`, `score`), not unrecognised keys.
> - `actions.checkin` is declared in `manifest.bridge.scopes`.
