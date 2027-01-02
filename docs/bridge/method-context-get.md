---
title: context.get
tab: bridge
group: Core Methods
order: 21
pitch: Tells your app where it was opened from and, with consent, who the person is to your app.
generated: true
---

`context.get` tells your mini app where it was launched from—returning your `appId`, the bridge version, and optional `actionId` or `roomId` values when opened from an Action or Room. Call it once on startup before invoking `actions.checkIn`.

| Property | Value |
|---|---|
| Scope | None (open method) |
| Who can use it | Any developer |
| Status | Available |

> [!NOTE] Standalone Launches
> When a user opens your app from the catalog or a direct link outside an Action, `actionId` and `roomId` are omitted. Keep your app usable in both modes.

## Parameters

None. Send no `params`, or an empty object.

## Result

| Field | Type | Description |
|---|---|---|
| `v` | number | The bridge version. |
| `appId` | string | Your app id. |
| `userId` | string or null | A stable pseudonym for this person in your app only. `null` until `profile.basic` is granted. That scope is not open to developer apps yet, so for now it is always `null`. |
| `actionId` | string | Present only when the app was opened from an Action. |
| `roomId` | string | Present only when the app was opened from a Room. |

## Errors

| Code | When | Recommended action |
|---|---|---|
| `4290` | More than 30 requests in 10 seconds. | Call once at startup and cache the context object in memory. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
const ctx = await window.aksa.request({ method: "context.get" });
if (ctx.actionId) {
  // Opened from an Action: no need to ask the person to link one.
  enableCheckInButton(ctx.actionId);
}
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "context.get",
  "params": {}
}
```

### JSON-RPC Response Envelope (Opened From A Room Action)

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "v": 1,
    "appId": "glass-counter",
    "userId": null,
    "actionId": "act_water_8_glasses",
    "roomId": "room_morning_habits"
  }
}
```

### JSON-RPC Response Envelope (Standalone Launch)

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "result": {
    "v": 1,
    "appId": "glass-counter",
    "userId": null
  }
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "error": {
    "code": 4290,
    "message": "Too many requests; retry after a short pause"
  }
}
```

> [!CHECKPOINT] Guard Optional Fields
> Always check `if (ctx.actionId)` before calling [actions.checkIn](/docs/mini-apps/bridge/actions-checkin). Treat `userId: null` as the normal case while `profile.basic` is closed.

> [!TIP] Cache Startup Context Once
> Call `context.get` once when your app boots and keep the result in memory. Re-calling it on every screen change or button tap wastes your rate limit and can trigger `4290`.

## Notes

- `userId` is the pseudonym, so it leaves the phone only after consent. Without `profile.basic` it is always `null`, and that is not an error. `profile.basic` is not open to developer apps yet.
- The `userId` differs for every app. It means nothing anywhere else. See [User Identity And Email](/docs/mini-apps/reference/user-identity-and-email).

## See Also

- [bridge.version](/docs/mini-apps/bridge/bridge-version) — Check the host bridge protocol version on startup.
- [actions.checkIn](/docs/mini-apps/bridge/actions-checkin) — Record a check-in using `ctx.actionId`.
- [profile.get](/docs/mini-apps/bridge/profile-get) — Reserved scope that will unlock `userId`.
- [Error Codes](/docs/mini-apps/reference/error-codes) — Full list of bridge error codes and retry guidance.

## Used By

- Bible Daily
- Daily Puzzle
- Daily Steps
- Dzikir Counter
- [Focus Timer](/docs/mini-apps/examples/focus-timer)
- Gratitude Journal
- Mantra Japa
- Metta Meditation
- Qur'an Daily
- Reading Log
- Rosary Daily
- Sedekah Log
- Sholat Tracker
- Water Intake
- WhatsApp Check-In
