---
title: ui.close
tab: bridge
group: Core Methods
order: 23
pitch: Closes your app and returns to Aksa.
generated: true
---

`ui.close` asks the Aksa host to close your mini app and return the user to the screen they came from (their Action, Room, or catalog). Use it when a short flow—like submitting a daily check-in or completing a form—finishes cleanly.

| Property | Value |
|---|---|
| Scope | None (open method) |
| Who can use it | Any developer |
| Status | Available |

## Parameters

None. Send no `params`, or an empty object.

## Result

| Field | Type | Description |
|---|---|---|
| `ok` | boolean | `true` when the host started closing. |

## Errors

| Code | When | Recommended action |
|---|---|---|
| `4200` | The phone could not do it right now. | Show an inline notice asking the user to tap the native Back/Close button. |
| `4290` | More than 30 requests in 10 seconds. | Guard your close button against repeated taps while closing. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
await window.aksa.request({ method: "ui.close" });
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "method": "ui.close",
  "params": {}
}
```

### JSON-RPC Response Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "result": {
    "ok": true
  }
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "error": {
    "code": 4200,
    "message": "The host could not close the app right now"
  }
}
```

### With AksaMini

If your page embeds [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js), use its wrapper:

```js
AksaMini.close();
```

## Notes

> [!CHECKPOINT] Save Before Closing
> Flush any pending writes with [storage.set](/docs/mini-apps/bridge/method-storage-set) and await [actions.checkIn](/docs/mini-apps/bridge/method-actions-checkin) before calling `ui.close`. The host may tear down the WebView immediately after acknowledging the request.

> [!TIP] Guard Against Double Taps
> Disable your Done or Close button as soon as `ui.close` is called so rapid taps do not queue duplicate requests or trigger rate-limit error `4290`.

- Calling `ui.close` outside Aksa is a no-op with `AksaMini.close()`, or rejects with `code: "no_host"` when using `window.aksa.request` directly.
- See [storage.set](/docs/mini-apps/bridge/method-storage-set), [actions.checkIn](/docs/mini-apps/bridge/method-actions-checkin), and [Error Codes](/docs/mini-apps/reference/error-codes).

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
