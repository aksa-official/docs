---
title: permissions.request
tab: bridge
group: Core Methods
order: 22
pitch: Asks for your declared scopes up front and reports one answer per scope.
generated: true
---

Asks the signed-in user for one or more permissions declared in your manifest in a single prompt, and returns the decision for each one. It never bypasses consent—every scope still passes through manifest validation, platform availability checks, remembered choices, and the consent sheet.

| Property | Value |
|---|---|
| Scope | None (open method) |
| Who can use it | Any developer |
| Status | Available |

> [!WARNING] Respect Remembered Denials
> If the user denies a scope, Aksa remembers that choice. Do not call `permissions.request` in a loop—hide or degrade the feature instead and let users re-enable it in **Settings > Connected Apps**.

## Parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `scopes` | string[] | Yes | 1 to 10 distinct scope names, each a known scope. Duplicates, unknown names or an empty list fail the whole call. |

## Result

| Field | Type | Description |
|---|---|---|
| `results` | object | One entry per requested scope: `granted`, `denied` or `unavailable`. |

## Errors

| Code | Meaning | Recommended action |
|---|---|---|
| `-32602` | Invalid params | Send 1 to 10 distinct, known scope strings. Duplicates or unknown names fail the whole call. |
| `-32601` | Method not found | Host does not support this method; `AksaMini.requestPermissions` maps this to `supported: false`. |
| `4290` | Rate limited | More than 30 requests in 10 seconds. Request declared scopes once during setup, not in a loop. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
const { results } = await window.aksa.request({
  method: "permissions.request",
  params: { scopes: ["actions.checkin", "calendar.write"] },
});
if (results["calendar.write"] !== "granted") hideCalendarFeatures();
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "permissions.request",
  "params": {
    "scopes": ["actions.checkin", "calendar.write"]
  }
}
```

### JSON-RPC Response Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "result": {
    "results": {
      "actions.checkin": "granted",
      "calendar.write": "denied"
    }
  }
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "error": {
    "code": -32602,
    "message": "Invalid params: scopes must contain 1 to 10 distinct known scope names"
  }
}
```

### With AksaMini

If your page embeds [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js), use its wrapper:

```js
const { supported, results } = await AksaMini.requestPermissions(["actions.checkin", "calendar.write"]);
```

> [!TIP] Ask At The Moment Of Need
> Wait until the person taps the feature that needs a scope before calling `permissions.request`. Requesting related scopes together in one prompt reduces interruptions and improves grant rates.

> [!CHECKPOINT] Handle Partial Grants
> Users can approve one scope and deny another in the same prompt. Always check `results[scope]` individually rather than assuming the entire batch succeeded.

## Notes

- `denied` is remembered. The person can only change it in Settings > Connected Apps, so do not ask again in a loop.
- `unavailable` means the phone cannot offer that scope (for example an iOS-restricted native scope). No sheet is shown.
- Only scopes in your manifest's `bridge.scopes` can come back `granted`.
- A host that does not know this method answers `-32601`. `AksaMini.requestPermissions` turns that into `supported: false`.
- See [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes), [context.get](/docs/mini-apps/bridge/method-context-get), and [Error Codes](/docs/mini-apps/reference/error-codes).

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
