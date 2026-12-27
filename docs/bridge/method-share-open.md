---
title: share.open
tab: bridge
group: Share Methods
order: 28
pitch: Opens the phone's share sheet with text from your app.
generated: true
---

Hands text to the system share sheet. The person chooses where it goes; your app never sees the destination.

| Property | Value |
|---|---|
| Scope | None (open method) |
| Who can use it | Any developer |
| Status | Available |

## Parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `text` | string | Yes | Up to 16,384 characters. |

## Result

| Field | Type | Description |
|---|---|---|
| `ok` | boolean | `true` when the sheet opened. |

## Errors

| Code | When |
|---|---|
| `-32602` | A parameter is missing, has the wrong type or is over its limit. |
| `4200` | The phone could not do it right now. |
| `4290` | More than 30 requests in 10 seconds. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
await window.aksa.request({
  method: "share.open",
  params: { text: "I read 4 pages of the Qur'an today on Aksa" },
});
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 12,
  "method": "share.open",
  "params": {
    "text": "I read 4 pages of the Qur'an today on Aksa"
  }
}
```

### JSON-RPC Response Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 12,
  "result": {
    "ok": true
  }
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 12,
  "error": {
    "code": 4200,
    "message": "The share sheet could not be opened right now"
  }
}
```

### With AksaMini

If your page embeds [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js), use its wrapper (which falls back to `navigator.share` and then clipboard copy outside Aksa):

```js
await AksaMini.share("I read 4 pages of the Qur'an today on Aksa");
```

## Notes

> [!NOTE] Privacy
> Share only text the person expects to leave the app. Never silently include personal data they did not enter.

- This is an open method: you do not need to declare any scope in `manifest.json`.
- If the phone cannot open the share sheet right now (`4200`), show the text in a selectable box or fall back to [clipboard.write](/docs/mini-apps/bridge/clipboard-write).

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
