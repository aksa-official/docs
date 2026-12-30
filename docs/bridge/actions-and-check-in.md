---
title: Actions And Check-In
tab: bridge
group: Building With The Bridge
order: 3
pitch: How your app opens from an Action and how a check-in completes it.
---

In Aksa, a mini app does its real work inside an **Action**—a recurring habit or task that people track together in a Room. When someone picks your app for their Action, your page opens right inside Aksa, automatically knows which Action launched it, and posts a check-in card back to the Room when they finish. No separate login or manual link pasting is required inside an Action.

## How An Action Opens Your App

1. A person creates an Action and taps the **`[Page]`** action type token.
2. In the **Choose Mini App** drawer, they search or pick your app under **Suggested Mini Apps**. Aksa links your app and fills in the Action defaults from your `manifest.json` (`action.title` and `action.minMinutes`).
3. When they open the Action, your app launches inside Aksa with the Action and Room context ready.

Call [`context.get`](/docs/mini-apps/bridge/method-context-get) on load to read that context. It returns `v`, `appId`, `userId` (`null` until `profile.basic` opens), plus `actionId` and `roomId` when opened from an Action or Room. When `actionId` is present, never ask the person to link an Action manually.

```json
// Request: context.get
{
  "jsonrpc": "2.0",
  "id": "ctx-1",
  "method": "context.get",
  "params": {}
}

// Response: context.get
{
  "jsonrpc": "2.0",
  "id": "ctx-1",
  "result": {
    "v": 1,
    "appId": "mini_waterlog",
    "userId": null,
    "actionId": "act_9k2mPq7",
    "roomId": "room_3x8vLn2"
  }
}
```

| Launch Mode | `actionId` | `roomId` | Recommended UI |
|---|---|---|---|
| Opened from an Action in Aksa | Present | Present | Show your app directly and check in automatically. |
| Opened from the Public Catalog or link | Absent | Absent | Keep the app usable standalone; optionally mount `AksaMini.mountActionLink`. |
| Plain browser tab (`web`) | Absent | Absent | Fall back to `localStorage` via `AksaMini.store`. |

## Checking In

[`actions.checkIn`](/docs/mini-apps/bridge/method-actions-checkin) posts a completion check-in to the Action's Room once the minimum minutes on the page have passed. It requires the `actions.checkin` scope (basic tier—available to every developer).

### Request And Response

```json
// Request: actions.checkIn
{
  "jsonrpc": "2.0",
  "id": "checkin-1",
  "method": "actions.checkIn",
  "params": {
    "actionId": "act_9k2mPq7",
    "roomId": "room_3x8vLn2",
    "title": "Daily Water Log",
    "score": 8,
    "summary": "8 glasses today",
    "proofData": {
      "unit": "glasses"
    }
  }
}

// Response (success)
{
  "jsonrpc": "2.0",
  "id": "checkin-1",
  "result": {
    "ok": true
  }
}

// Error (rate limited: more than 30 calls in 10 seconds)
{
  "jsonrpc": "2.0",
  "id": "checkin-1",
  "error": {
    "code": 4290,
    "message": "Too many requests"
  }
}
```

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

| Field | Type | Limit | Notes |
|---|---|---|---|
| `actionId` | `string` | Up to 128 chars | Read from `context.get`. |
| `roomId` | `string` | Up to 128 chars | Defaults to the Action's Room. |
| `title` | `string` | Up to 120 chars | Optional title override for the card. |
| `score` | `number` | Integer `0`–`1,000,000` | Clamped if outside range. |
| `summary` | `string` | Up to 280 chars | Shown on the Room check-in card. |
| `proofData` | `object` | Plain key/value metadata | Optional structured proof details. |

If you embed [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js), `AksaMini.checkIn(options)` (alias `AksaMini.completeAction(options)`) wraps this call and falls back cleanly outside Aksa.

> [!NOTE] Time Is The Proof
> A mini app Action is proved by the time spent in the app. Set `action.minMinutes` (`1` to `180`) to match the real habit rather than picking `1` minute for everything.

## When There Is No Action

Outside Aksa, or when someone opens your app directly from a link or the [Public Catalog](/apps), `context.get` returns no `actionId`. Keep your app useful on its own, and use `AksaMini.mountActionLink` if you want to let people paste an Action link once.

> [!CHECKPOINT] Checkpoint
> - You read `context.get` instead of asking for an Action link inside an Action.
> - `actions.checkIn` sends real fields (`actionId`, `summary`, `score`), not unrecognised keys.
> - `actions.checkin` is declared in `manifest.bridge.scopes`.

> [!TIP] Handle Check-In Errors Gracefully
> Disable the check-in button while a request is in flight to avoid duplicate taps. If `actions.checkIn` fails (for example, `4200` when the scope is missing or `4290` on rate limit), keep the user's progress saved in storage and show a clear retry button. See [Error Codes](/docs/mini-apps/reference/error-codes) and [Handle Errors Gracefully](/docs/mini-apps/guides/handle-errors-gracefully).

See also [Storage And Context](/docs/mini-apps/bridge/storage-and-context) and [Limits And Quotas](/docs/mini-apps/reference/limits-and-quotas).
