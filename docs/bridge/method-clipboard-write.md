---
title: clipboard.write
tab: bridge
group: Share Methods
order: 29
pitch: Copies text to the clipboard.
generated: true
---

Writes plain text to the device clipboard in response to a user action.

> [!NOTE] Write-Only & Rate Limited
> Aksa exposes no clipboard read method. Every successful write displays a host notice (`"<App> copied to the clipboard"`), and writes are throttled to one every 2 seconds.

| Property | Value |
|---|---|
| Scope | None (open method) |
| Who can use it | Any developer |
| Status | Available |

## Parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `text` | string | Yes | Plain text to copy, up to 16,384 characters. |

## Result

| Field | Type | Description |
|---|---|---|
| `ok` | boolean | `true` when the text was copied to the clipboard. |

## Errors

| Code | Meaning | Recommended action |
|---|---|---|
| `-32602` | Invalid params | `text` is missing, not a string, or exceeds 16,384 characters. Trim or shorten the value before calling. |
| `4200` | Unavailable | The device could not write to the clipboard right now. Show the text so the user can copy it manually. |
| `4290` | Rate limited | Exceeded 1 write per 2 seconds (or 30 bridge requests in 10 seconds). Disable the Copy button briefly after a write. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
async function copyText(shareLink) {
  try {
    const { ok } = await window.aksa.request({
      method: "clipboard.write",
      params: { text: shareLink },
    });
    if (ok) toast("Copied");
  } catch (err) {
    if (err.code === 4290) {
      toast("Please wait a moment before copying again.");
      return;
    }
    toast("Could not copy. Long-press the text to copy it manually.");
  }
}
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 12,
  "method": "clipboard.write",
  "params": {
    "text": "https://aksa.app/a/DEMO42"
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
    "code": 4290,
    "message": "Rate limit exceeded"
  }
}
```

### With AksaMini

If your page embeds [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js), use its wrapper:

```js
const copied = await AksaMini.copy(shareLink);
```

> [!TIP] Show Confirmation State Briefly
> After `clipboard.write` resolves with `{ ok: true }`, swap the button label to **Copied** for 2 seconds and disable re-taps during that window to match the host throttle and avoid `4290`.

## Notes

- Only call `clipboard.write` from an explicit user gesture such as a **Copy** button tap. Never copy silently on page load.
- For sharing links or text to other apps, prefer [share.open](/docs/mini-apps/bridge/method-share-open) instead of the clipboard.

## See Also

- [share.open](/docs/mini-apps/bridge/method-share-open) — Open the native share sheet for links and text.
- [Error Codes](/docs/mini-apps/reference/error-codes) — Full list of bridge error codes including `4200` and `4290`.
- [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js) — Helper wrapper exposing `AksaMini.copy()`.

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
