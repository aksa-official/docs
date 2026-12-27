---
title: share.open
tab: bridge
group: Share Methods
order: 28
pitch: Opens the phone's share sheet with text from your app.
generated: true
---

Hands plain text to the device's system share sheet so the user can choose where to send it. Your mini app never sees which app or contact the user picked.

> [!NOTE] Privacy & Open Method
> `share.open` requires no scope in your manifest. Share only text the user expects to leave the app, and never include personal data they did not enter.

| Property | Value |
|---|---|
| Scope | None (open method) |
| Who can use it | Any developer |
| Status | Available |

## Parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `text` | string | Yes | Plain text to share, up to 16,384 characters. |

## Result

| Field | Type | Description |
|---|---|---|
| `ok` | boolean | `true` when the system share sheet opened. |

## Errors

| Code | Meaning | Recommended action |
|---|---|---|
| `-32602` | Invalid params | `text` is missing, not a string, or exceeds 16,384 characters. Trim or shorten the value before calling. |
| `4200` | Unavailable | The device could not open the share sheet right now. Show selectable text or fall back to [clipboard.write](/docs/mini-apps/bridge/method-clipboard-write). |
| `4290` | Rate limited | More than 30 bridge requests in 10 seconds. Briefly disable the Share button after a tap. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
async function shareProgress(summary) {
  try {
    const { ok } = await window.aksa.request({
      method: "share.open",
      params: { text: summary },
    });
    return ok;
  } catch (err) {
    if (err.code === 4200) {
      // Fall back to copying so the user can still share manually.
      await window.aksa.request({
        method: "clipboard.write",
        params: { text: summary },
      });
      toast("Share sheet unavailable. Copied to clipboard instead.");
      return false;
    }
    if (err.code === 4290) {
      toast("Please wait a moment before sharing again.");
      return false;
    }
    toast("Could not open share sheet right now.");
    return false;
  }
}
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
  "result": { "ok": true }
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 13,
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

- Only call `share.open` from an explicit user gesture such as a **Share** button tap. Never trigger the share sheet on page load.
- If the phone cannot open the share sheet right now (`4200`), show the text in a selectable box or fall back to [clipboard.write](/docs/mini-apps/bridge/method-clipboard-write).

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
