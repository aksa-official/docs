---
title: notifications.subscribe
tab: bridge
group: Device Methods
order: 40
pitch: Asks to send notifications through Aksa.
generated: true
---

Asks the signed-in user for permission to send notifications through Aksa, such as habit reminders or streak alerts. This scope is currently reserved and will open to verified developers in a future release.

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
| `4001` | Consent denied | The user declined now or earlier. Continue without reminders and do not re-prompt immediately. |
| `4200` | Scope not open | `notifications` is not open to developer apps yet. Catch `4200` and offer a calendar reminder fallback. |
| `4290` | Rate limited | More than 30 requests in 10 seconds. Throttle calls to explicit user actions. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
// Reserved: answers 4200 today. Handle it so your app degrades cleanly.
try {
  await window.aksa.request({ method: "notifications.subscribe" });
} catch (err) {
  if (err.code === 4200) {
    showCalendarReminderFallback();
  }
}
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 21,
  "method": "notifications.subscribe",
  "params": {}
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 21,
  "error": {
    "code": 4200,
    "message": "notifications scope is not available for developer apps yet"
  }
}
```

## Notes

- Do not make core features depend on this method while it returns `4200`. Check [bridge.version](/docs/mini-apps/bridge/method-bridge-version) and handle `4200` gracefully.
- When it ships, the first call opens a consent sheet and users can revoke it anytime in **Settings > Connected Apps**.
- Requires a verified developer account. See [notifications.status](/docs/mini-apps/bridge/method-notifications-status) and [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes).

## Used By

No starter app calls this method yet.
