---
title: report.open
tab: bridge
group: Core Methods
order: 24
pitch: Opens the host's report sheet for your app.
generated: true
---

Opens the host app's native report sheet for your mini app. Every mini app must expose a way for users to report abuse or policy violations; the host owns the sheet UI and submission flow.

> [!NOTE] Host-Owned Flow
> Your page cannot pre-fill a target, reason, or message body. Passing any parameter is rejected with `-32602` to protect user-submitted reports from tampering.

| Property | Value |
|---|---|
| Scope | None (open method) |
| Who can use it | Any developer |
| Status | Available |

## Parameters

None. Send no `params`, or an empty object (`{}`).

## Result

| Field | Type | Description |
|---|---|---|
| `ok` | boolean | `true` only when the user submitted a report and the server accepted it. `false` if they cancelled. |

## Errors

| Code | Meaning | Recommended action |
|---|---|---|
| `-32602` | Invalid params | Any parameter was passed. Omit `params` or send `{}`. |
| `4200` | Unavailable | The host could not open the report sheet right now. Retry when the user taps again. |
| `4290` | Rate limited | More than 30 requests in 10 seconds. Wait before retrying. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
async function openReportSheet() {
  try {
    const { ok } = await window.aksa.request({ method: "report.open" });
    if (ok) showNotice("Thank you. Your report was submitted.");
  } catch (err) {
    if (err.code === 4200) {
      showNotice("Could not open the report sheet right now.");
      return;
    }
    throw err;
  }
}

reportButton.addEventListener("click", openReportSheet);
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 21,
  "method": "report.open"
}
```

### JSON-RPC Response Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 21,
  "result": {
    "ok": false
  }
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 21,
  "error": {
    "code": 4200,
    "message": "Could not open the report sheet right now"
  }
}
```

> [!TIP] Keep Reporting Easy To Find
> Place a clearly labeled **Report** button in your settings or footer menu so users can always reach the host's report sheet in one or two taps without hunting through nested screens.

> [!CHECKPOINT] Before Wiring `report.open`
> - Pass no `params` (or `{}`): any parameter triggers `-32602`.
> - Only show a submission confirmation message when `ok` is `true`; cancellation returns `ok: false`.

## Notes

- Trigger `report.open` only from a clear user action, such as a **Report** link in your settings or footer menu.
- Never show a fake confirmation when `ok` is `false`.
- See [Developer Policy](/docs/mini-apps/policies/developer-policy) for safety and reporting requirements.

## See Also

- [ui.close](/docs/mini-apps/bridge/method-ui-close) — Return the user to Aksa when appropriate.
- [Developer Policy](/docs/mini-apps/policies/developer-policy) — Safety, moderation, and in-app reporting requirements.
- [Error Codes](/docs/mini-apps/reference/error-codes) — Full list of bridge error codes including `-32602` and `4200`.

## Used By

No starter app calls this method yet.
