---
title: Limits And Quotas
tab: reference
group: Runtime
order: 21
pitch: Every size, count and rate limit your app runs into, in one table.
---

Every Aksa mini app runs inside a strict sandbox so it stays fast on every phone and cannot interfere with other apps. Each limit below is enforced either when you submit your app or at runtime by the Aksa host—so your app can design around them predictably.

## The Limits

| Area | Limit | Behavior when reached |
|---|---|---|
| App bundle | 2 MB, single `index.html` | Submit check fails. |
| One bridge message | 64 KB | Call rejects with `-32700` (Invalid message). |
| Message `id` | String up to 64 characters, or finite number | Call rejects with `-32600` (Invalid request). |
| Bridge request rate | 30 requests per 10 seconds, per app | Call rejects with `4290` (Too many requests). |
| Storage key | 1 to 128 characters (`A-Z`, `a-z`, `0-9`, `. _ : -`) | Call rejects with `-32602` (Invalid params). |
| One stored value | 65,536 characters | Call rejects with `-32602` (Invalid params). |
| Total app storage | About 256 KB of text | `storage.set` resolves with `{ ok: false, reason: "quota" }`. |
| `share.open` / `clipboard.write` text | 16,384 characters | Call rejects with `-32602` (Invalid params). |
| Scopes in one `permissions.request` | 1 to 10, no duplicates | Call rejects with `-32602` (Invalid params). |
| `actions.checkIn` fields | `actionId` and `roomId` 128 chars, `title` 120, `summary` 280, `score` 0–1,000,000 | Values are truncated or clamped to fit. |

> [!NOTE] Soft Quota vs. Hard Rejection
> Most limits reject the Promise with a numeric `code`. Total storage quota is the exception: `storage.set` resolves normally with `{ ok: false, reason: "quota" }` so your app can trim old data and retry.

## Example: Handling Quota Full

### JSON-RPC Response Envelope (Soft Quota)

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "result": {
    "ok": false,
    "reason": "quota"
  }
}
```

### JSON-RPC Error Envelope (Hard Limit Exceeded)

```json
{
  "jsonrpc": "2.0",
  "id": 8,
  "error": {
    "code": -32602,
    "message": "Invalid params"
  }
}
```

```js
const result = await window.aksa.request({
  method: "storage.set",
  params: { key: "app.state.v1", value: JSON.stringify(state) },
});

if (result && result.ok === false && result.reason === "quota") {
  state.history = state.history.slice(-30);
  await window.aksa.request({
    method: "storage.set",
    params: { key: "app.state.v1", value: JSON.stringify(state) },
  });
}
```

## Designing Around Them

- **Save in one value, not many.** Keep your state as one JSON object under one key. It takes a single bridge call and cannot be half written.
- **Save on change, not on a timer.** Thirty calls in ten seconds is plenty for a person tapping, and too few for a polling loop.
- **Treat a full quota as normal.** Show a clear message and drop the oldest history entries first.
- **Stay small.** A typical starter app is 40 to 160 KB. Treat 2 MB as a ceiling, not a target.

See also [Error Codes](/docs/mini-apps/reference/error-codes), [Storage And Context](/docs/mini-apps/bridge/storage-and-context), and [Automatic Checks](/docs/mini-apps/reference/automatic-checks).
