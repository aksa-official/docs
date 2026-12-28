---
title: calendar.addEvent
tab: bridge
group: Device Methods
order: 42
pitch: Adds an event to the calendar.
generated: true
---

Requests permission to add an event to the user's device calendar.

> [!WARNING] Reserved
> This method is part of the bridge contract but does not have a live host handler in the Aksa app yet. Today it always responds with error `4200`. Handle `4200` gracefully so your app works cleanly now and when the handler ships.

| Property | Value |
|---|---|
| Scope | `calendar.write` |
| Who can use it | Any developer |
| Status | Reserved: answers `4200` today |

## Parameters

Parameters are finalized when the host handler ships. Do not depend on undocumented fields while the method is reserved.

## Result

The response shape is finalized when the host handler ships.

## Errors

| Code | Meaning | Recommended action |
|---|---|---|
| `4001` | Consent denied | The user declined calendar access now or earlier. Offer a manual reminder or copy-to-clipboard fallback. |
| `4200` | Not available | Returned on every call today while the handler is reserved. Show a graceful fallback (such as copying event details or downloading an `.ics` summary). |
| `4290` | Rate limited | More than 30 requests in 10 seconds. Wait before retrying. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
async function addReminderToCalendar() {
  try {
    await window.aksa.request({ method: "calendar.addEvent" });
    showNotice("Event added to your calendar.");
  } catch (err) {
    if (err.code === 4200) {
      // Reserved today: fall back to a copyable summary or in-app reminder.
      showNotice("Calendar integration is not available yet. Copy details instead.");
      return;
    }
    if (err.code === 4001) {
      showNotice("Calendar permission was declined.");
      return;
    }
    throw err;
  }
}
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "calendar.addEvent"
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "error": {
    "code": 4200,
    "message": "Method is not available on this host yet"
  }
}
```

## Notes

- You can declare `calendar.write` in your manifest during review, but core app flows must not block on this method while it returns `4200`.
- When the handler ships, the first call opens a consent sheet and users can revoke access anytime in Settings > Connected Apps.
- Use [bridge.version](/docs/mini-apps/bridge/bridge-version) and [Handle Errors Gracefully](/docs/mini-apps/guides/handle-errors-gracefully) to keep reserved-method fallbacks resilient.

> [!TIP] Offer A Manual Fallback
> Until `calendar.addEvent` ships, provide a copyable event summary or plain-text schedule using [clipboard.write](/docs/mini-apps/bridge/method-clipboard-write) so users can still save reminders without leaving your app.

> [!CHECKPOINT] Before Using Calendar Actions
> - Do not block core app flows on `calendar.addEvent` while it returns `4200`.
> - Verify that tapping your calendar action today shows a helpful fallback instead of an unhandled promise rejection.

## See Also

- [clipboard.write](/docs/mini-apps/bridge/method-clipboard-write) — Copy event details as a fallback while `calendar.addEvent` is reserved.
- [bridge.version](/docs/mini-apps/bridge/method-bridge-version) — Check the host bridge version before calling newer methods.
- [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) — Full scope rollout table and review rules.
- [Handle Errors Gracefully](/docs/mini-apps/guides/handle-errors-gracefully) — Patterns for handling `4001` and `4200` errors.

## Used By

No starter app calls this method yet.
