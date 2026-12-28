---
title: actions.checkIn
tab: bridge
group: Actions And Identity
order: 30
pitch: Reports a finished activity to the Action or Room your app was opened from.
generated: true
---

Posts a completion event to the Action's Room, with an optional score, summary, and structured `proofData` payload. Use it whenever a user finishes a habit or daily challenge inside your mini app.

| Property | Value |
|---|---|
| Scope | `actions.checkin` |
| Who can use it | Any developer |
| Status | Available |

> [!NOTE] Room Binding
> A mini app cannot choose which Room receives a check-in. The host binds the call to the Room the app was opened from and silently ignores any `roomId` parameter you pass.

## Parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `actionId` | string | No | Up to 128 characters. Usually taken from `context.get`. |
| `roomId` | string | No | Ignored. The check-in always goes to the Room the app was opened from; a `roomId` you send is dropped, so an app cannot post into any other Room. |
| `title` | string | No | Up to 120 characters. Defaults to the Action's title, then the app's name. |
| `score` | number | No | A whole number from 0 to 1,000,000. Other values are rounded and clamped. |
| `summary` | string | No | Up to 280 characters. |
| `proofData` | object | No | A plain object of your own fields. Arrays are ignored. |

## Result

| Field | Type | Description |
|---|---|---|
| `ok` | boolean | `true` when the check-in was posted, or when there was no Room to post to. |
| `messageId` | string | The Room message, when one was posted. |
| `roomId` | string | The Room it went to. |
| `score` | number or null | The score you sent. |
| `summary` | string or null | The summary you sent. |
| `error` | string | Present only with `ok: false`. |

## Errors

| Code | Meaning | Recommended action |
|---|---|---|
| `4001` | Consent denied | The user declined now or earlier. Keep the local progress saved and avoid re-prompting in a loop. |
| `4200` | Unavailable | The phone cannot offer it, the scope is gated, or the app has no live listing. Fall back to local-only completion and let the user retry later. |
| `4290` | Rate limited | More than 30 requests in 10 seconds. Debounce check-in taps and disable the button while pending. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
const ctx = await window.aksa.request({ method: "context.get" });
const r = await window.aksa.request({
  method: "actions.checkIn",
  params: {
    actionId: ctx.actionId,
    score: 12,
    summary: "Finished the daily puzzle",
    proofData: { streakDays: 5, durationSec: 94 },
  },
});
if (!r.ok) toast("Could not check in");
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "actions.checkIn",
  "params": {
    "actionId": "act_daily_puzzle",
    "score": 12,
    "summary": "Finished the daily puzzle"
  }
}
```

### JSON-RPC Response Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "result": {
    "ok": true,
    "messageId": "msg_01j8x2k9p4",
    "roomId": "room_daily_puzzle",
    "score": 12,
    "summary": "Finished the daily puzzle"
  }
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "error": {
    "code": 4001,
    "message": "User denied scope actions.checkin"
  }
}
```

### With AksaMini

If your page embeds [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js), use its wrapper:

```js
await AksaMini.checkIn({ actionId: ctx.actionId, score: 12, summary: "Finished the daily puzzle" });
```

## Notes

- Declare the `actions.checkin` scope in your manifest. It is a basic scope, so any developer can use it.
- The host posts a completion message to the Room. Keep `summary` short and meaningful to the people reading it.
- Outside a Room the call returns `ok: true` without posting anything. A `roomId` in `params` never changes that: the Room comes only from how the person opened your app.

> [!TIP] Prevent Duplicate Check-Ins
> Disable your submit button while `actions.checkIn` is pending so rapid taps do not hit the `4290` rate limit or create duplicate Room messages.

> [!CHECKPOINT] Before Shipping Check-Ins
> - Read `actionId` from [context.get](/docs/mini-apps/bridge/method-context-get) rather than hard-coding it.
> - Pass a plain object for `proofData` (never an array) and keep `summary` under 280 characters.
> - Treat `ok: true` without `messageId` as normal when the app is launched outside a Room.

## See Also

- [Actions And Check-In](/docs/mini-apps/bridge/actions-and-check-in) for the full launch-to-check-in flow.
- [context.get](/docs/mini-apps/bridge/method-context-get) to read the active `actionId` and `roomId`.
- [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) to declare `actions.checkin` in `manifest.json`.
- [Error Codes](/docs/mini-apps/reference/error-codes) for every bridge error envelope.

## Used By

- [Bible Daily](/docs/mini-apps/examples/bible-daily)
- [Daily Puzzle](/docs/mini-apps/examples/daily-puzzle)
- [Daily Steps](/docs/mini-apps/examples/daily-steps)
- [Dzikir Counter](/docs/mini-apps/examples/dzikir-counter)
- [Focus Timer](/docs/mini-apps/examples/focus-timer)
- [Gratitude Journal](/docs/mini-apps/examples/gratitude-journal)
- [Mantra Japa](/docs/mini-apps/examples/mantra-japa)
- [Metta Meditation](/docs/mini-apps/examples/metta-meditation)
- [Qur'an Daily](/docs/mini-apps/examples/qur-an-daily)
- [Reading Log](/docs/mini-apps/examples/reading-log)
- [Rosary Daily](/docs/mini-apps/examples/rosary-daily)
- [Sedekah Log](/docs/mini-apps/examples/sedekah-log)
- [Sholat Tracker](/docs/mini-apps/examples/sholat-tracker)
- [Water Intake](/docs/mini-apps/examples/water-intake)
- [WhatsApp Check-In](/docs/mini-apps/examples/whatsapp-check-in)
