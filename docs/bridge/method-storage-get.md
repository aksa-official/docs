---
title: storage.get
tab: bridge
group: Data Methods
order: 25
pitch: Reads one value from your app's own storage on the phone.
generated: true
---

`storage.get` reads a single text value by key from your app's isolated on-device store. Storage is scoped to your app and the signed-in account, so other mini apps cannot read or overwrite your keys.

| Property | Value |
|---|---|
| Scope | None (open method) |
| Who can use it | Any developer |
| Status | Available |

## Parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `key` | string | Yes | 1 to 128 characters using letters, digits, and `. _ : -`. |

## Result

| Field | Type | Description |
|---|---|---|
| `value` | string or null | The stored text, or `null` when the key has never been set. |

## Errors

| Code | When | Recommended action |
|---|---|---|
| `-32602` | A parameter is missing, has the wrong type, or exceeds its limit. | Validate `key` format before calling. |
| `4200` | Storage is unavailable (no signed-in account or device store error). | Fall back to in-memory defaults. |
| `4290` | More than 30 requests in 10 seconds. | Debounce reads and cache state in memory. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
const { value } = await window.aksa.request({
  method: "storage.get",
  params: { key: "glasses" },
});
const glasses = value === null ? 0 : Number(value);
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "storage.get",
  "params": {
    "key": "glasses"
  }
}
```

### JSON-RPC Response Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "result": {
    "value": "4"
  }
}
```

When the key has never been written, `result.value` is `null` rather than an error:

```json
{
  "jsonrpc": "2.0",
  "id": 8,
  "result": {
    "value": null
  }
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "error": {
    "code": 4200,
    "message": "Storage is unavailable right now"
  }
}
```

### With AksaMini

If your page embeds [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js), use its JSON helper:

```js
const state = await AksaMini.store.getJSON("state", { glasses: 0 });
```

> [!CHECKPOINT] Always Handle `null`
> A missing key returns `{ value: null }`, not an error. Always parse defensively with a default value when initializing app state.

> [!TIP] Cache Reads In Memory
> Load your saved state once at startup and keep it in memory for UI renders. Repeated `storage.get` calls on every tap or frame waste bridge quota and trigger error `4290`.

> [!TIP] Version Your Keys
> Include a short version prefix in your key names (for example `state.v1`) so future updates can migrate saved data cleanly without breaking older JSON shapes.

## Notes

- Storage holds text only. Serialize numbers and objects with `JSON.stringify` and `JSON.parse`.
- Prefer `storage.get` over `localStorage` because served mini apps run in a sandbox where DOM storage may be unavailable or cleared.
- See [storage.set](/docs/mini-apps/bridge/method-storage-set), [storage.remove](/docs/mini-apps/bridge/method-storage-remove), [Storage And Context](/docs/mini-apps/bridge/storage-and-context), and [Limits And Quotas](/docs/mini-apps/reference/limits-and-quotas).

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
