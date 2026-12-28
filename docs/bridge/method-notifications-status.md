---
title: notifications.status
tab: bridge
group: Device Methods
order: 39
pitch: Reads whether notifications are on.
generated: true
---

Checks whether the signed-in user currently has notifications turned on for your mini app so your settings screen can reflect the real state without guessing. This scope is currently reserved and returns `4200` until it opens to verified developers.

> [!WARNING] Not Open Yet
> The `notifications` scope is not open to developer apps yet. Sensitive permissions are rolling out step by step; for now, apps can use check-in and calendar scopes. Submissions declaring `notifications` are rejected, and calls on device return error `4200`.

| Property | Value |
|---|---|
| Scope | `notifications` |
| Who can use it | Verified developers (when open) |
| Status | Reserved: answers `4200` for developer apps |

## Parameters

Not yet finalized. Parameters will be published when the method ships.

## Result

Not yet finalized. Result fields will be published when the method ships.

## Errors

| Code | Meaning | Recommended action |
|---|---|---|
| `4001` | Consent denied | The user declined now or earlier. Treat notifications as disabled. |
| `4200` | Scope not open | `notifications` is not open to developer apps yet. Catch `4200` and hide notification toggles. |
| `4290` | Rate limited | More than 30 requests in 10 seconds. Check status once on app launch. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
// Reserved: answers 4200 today. Handle it so your app degrades cleanly.
try {
  await window.aksa.request({ method: "notifications.status" });
} catch (err) {
  if (err.code === 4200) {
    hideNotificationToggle();
  }
}
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 22,
  "method": "notifications.status",
  "params": {}
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 22,
  "error": {
    "code": 4200,
    "message": "notifications scope is not available for developer apps yet"
  }
}
```

> [!TIP] Hide Unavailable Controls
> Check notification status once when your settings screen opens. When the bridge answers `4200`, hide the notification toggle completely instead of showing a switch that cannot be turned on yet.

> [!CHECKPOINT] Before Checking Notification Status
> - Do not declare `notifications` in `manifest.json` while the scope is closed—submissions that include it are rejected.
> - Wrap `notifications.status` in `try/catch` and treat `4200` as unavailable and `4001` as disabled.

## Notes

- Check [bridge.version](/docs/mini-apps/bridge/method-bridge-version) and handle `4200` gracefully before showing notification UI.
- When it ships, users can revoke permission anytime in **Settings > Connected Apps**.
- Requires a verified developer account.

## See Also

- [notifications.subscribe](/docs/mini-apps/bridge/method-notifications-subscribe) — Ask the user for permission to send notifications.
- [calendar.addEvent](/docs/mini-apps/bridge/method-calendar-addevent) — Reminder fallback you can use while `notifications` is closed.
- [bridge.version](/docs/mini-apps/bridge/method-bridge-version) — Check the host bridge version before calling newer methods.
- [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) — Which scopes are open for developer apps today.
- [Error Codes](/docs/mini-apps/reference/error-codes) — Full reference for `4001`, `4200`, and `4290`.

## Used By

No starter app calls this method yet.
