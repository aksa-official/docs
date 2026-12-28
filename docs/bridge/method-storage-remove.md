---
title: storage.remove
tab: bridge
group: Data Methods
order: 27
pitch: Deletes one value from your app's own storage on the phone.
generated: true
---

`storage.remove` deletes a single key from your app's isolated on-device store. Removing a key that does not exist succeeds cleanly and is safe to call repeatedly.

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
| `ok` | boolean | `true` when the key is removed (or was already absent). |

## Errors

| Code | When | Recommended action |
|---|---|---|
| `-32602` | A parameter is missing, has the wrong type, or exceeds its limit. | Validate `key` format before calling. |
| `4200` | Storage cannot be written (no signed-in account or device store error). | Keep UI usable and retry later. |
| `4290` | More than 30 requests in 10 seconds. | Avoid deleting many keys in a tight loop. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
await window.aksa.request({
  method: "storage.remove",
  params: { key: "draft" },
});
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 11,
  "method": "storage.remove",
  "params": {
    "key": "draft"
  }
}
```

### JSON-RPC Response Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 11,
  "result": {
    "ok": true
  }
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 11,
  "error": {
    "code": 4200,
    "message": "Storage cannot be written right now"
  }
}
```

### With AksaMini

If your page embeds [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js), use its wrapper:

```js
await AksaMini.store.remove("draft");
```

> [!NOTE] Idempotent Cleanup
> Calling `storage.remove` on an unset key returns `{ ok: true }`. Use it freely when resetting drafts or pruning old records to free up quota for [storage.set](/docs/mini-apps/bridge/method-storage-set).

## See Also

- [storage.get](/docs/mini-apps/bridge/method-storage-get) — Read a stored value before deciding whether to remove it.
- [storage.set](/docs/mini-apps/bridge/method-storage-set) — Write or overwrite a value in on-device storage.
- [Storage And Context](/docs/mini-apps/bridge/storage-and-context) — Overview of isolated per-app storage and quotas.

> [!TIP] Clear In-Memory State After Removal
> Because `storage.remove` succeeds cleanly even when a key is missing, you can run it unconditionally during a Reset Progress flow and then clear your in-memory copy of that key.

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
