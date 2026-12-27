---
title: storage.set
tab: bridge
group: Data Methods
order: 26
pitch: Writes one value to your app's own storage on the phone.
generated: true
---

`storage.set` writes a single text value by key to your app's isolated on-device store. If a write would exceed your app's storage quota, the bridge returns `ok: false` with `reason: "quota"` instead of throwing an error.

| Property | Value |
|---|---|
| Scope | None (open method) |
| Who can use it | Any developer |
| Status | Available |

## Parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `key` | string | Yes | 1 to 128 characters using letters, digits, and `. _ : -`. |
| `value` | string | Yes | Text up to 65,536 characters. Total app storage is about 256 KB. |

## Result

| Field | Type | Description |
|---|---|---|
| `ok` | boolean | `true` if saved, or `false` when the write exceeded quota. |
| `reason` | string | Present only when `ok` is `false` (for example `"quota"`). |

## Errors

| Code | When | Recommended action |
|---|---|---|
| `-32602` | A parameter is missing, has the wrong type, or exceeds its limit. | Keep `value` a string under 65,536 chars. |
| `4200` | Storage cannot be written (no signed-in account or device store error). | Keep state in memory and prompt the user to retry. |
| `4290` | More than 30 requests in 10 seconds. | Batch rapid updates and debounce saves. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
const res = await window.aksa.request({
  method: "storage.set",
  params: { key: "state", value: JSON.stringify(state) },
});
if (!res.ok) {
  showQuotaMessage(res.reason);
}
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "storage.set",
  "params": {
    "key": "state",
    "value": "{\"glasses\":4}"
  }
}
```

### JSON-RPC Response Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "result": {
    "ok": true
  }
}
```

Quota exceeded (normal result, not an error envelope):

```json
{
  "jsonrpc": "2.0",
  "id": 10,
  "result": {
    "ok": false,
    "reason": "quota"
  }
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "error": {
    "code": 4200,
    "message": "Storage is unavailable right now"
  }
}
```

### With AksaMini

If your page embeds [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js), use its wrapper:

```js
await AksaMini.store.setJSON("state", state);
```

> [!WARNING] Quota Is Not An Exception
> Always inspect `res.ok`. A full 256 KB store resolves normally with `{ ok: false, reason: "quota" }`. Prune old history entries before retrying.

> [!TIP] Debounce Rapid Writes
> When users tap quickly (for example in a counter or checklist), update in-memory state immediately and debounce `storage.set` by 250–500 ms so you stay well under the 30 requests per 10 seconds limit (`4290`).

## Notes

- Use `storage.set` instead of `localStorage`; served mini apps run in a sandbox where direct DOM storage may not work.
- With no signed-in account, the host answers `4200` for writes.
- See [storage.get](/docs/mini-apps/bridge/method-storage-get), [storage.remove](/docs/mini-apps/bridge/method-storage-remove), [Storage And Context](/docs/mini-apps/bridge/storage-and-context), and [Limits And Quotas](/docs/mini-apps/reference/limits-and-quotas).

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
