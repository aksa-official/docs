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
| Storage key (`storage.*`) | 1 to 128 characters matching `^[A-Za-z0-9._:-]+$` (`A-Z`, `a-z`, `0-9`, `.`, `_`, `:`, `-`) | Call rejects with `-32602` (Invalid params). |
| One stored value (`storage.set`) | String up to 65,536 characters | Call rejects with `-32602` (Invalid params). |
| Total app storage | About 256 KB of text across all keys | `storage.set` resolves with `{ ok: false, reason: "quota" }`. |
| `share.open` / `clipboard.write` text | 16,384 characters | Call rejects with `-32602` (Invalid params). |
| Scopes in one `permissions.request` | 1 to 10, no duplicates | Call rejects with `-32602` (Invalid params). |
| `actions.checkIn` fields | `actionId` and `roomId` 128 chars, `title` 120, `summary` 280, `score` 0–1,000,000 | Values are truncated or clamped to fit. |

> [!NOTE] Soft Quota vs. Hard Rejection
> Most limits reject the Promise with a numeric `code`. Total storage quota is the exception: `storage.set` resolves normally with `{ ok: false, reason: "quota" }` so your app can trim old data and retry.

## Handling Storage Quota And Serialization Errors

`storage.set` accepts a string `value` only. Invalid keys, non-string or oversized values, and values rejected by `JSON.stringify` (circular references, `BigInt`, standalone `undefined` or functions) fail before or at the bridge boundary; see [JSON Serialization Rules](/docs/mini-apps/bridge/storage-and-context#json-serialization-rules) for the full table. Exceeding the app's total storage quota is different: it is a **resolved result**, not an exception.

| Outcome | How it reaches your app | Recommended action |
|---|---|---|
| Quota exceeded | `storage.set` resolves `{ ok: false, reason: "quota" }` | Prune old history or obsolete keys (idempotent `storage.remove`), then retry once with a smaller payload. |
| Invalid key or value | Promise rejects with `-32602` (Invalid params) | Validate the key against `^[A-Za-z0-9._:-]{1,128}$` and ensure `value` is a `string` under 65,536 characters. |
| Serialization failure | `JSON.stringify` throws `TypeError` locally | Catch it before calling the bridge; remove circular references or convert `BigInt`. |
| Storage unavailable | Promise rejects with `4200` | Keep state in memory and show a calm retry message. |
| Rate limit | Promise rejects with `4290` (30 requests / 10 s) | Debounce saves and space out retries. |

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

### JSON-RPC Error Envelope (Bridge Rate Limit `4290`)

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "error": {
    "code": 4290,
    "message": "Too many requests"
  }
}
```

### Prune And Retry (TypeScript)

Always inspect `result.ok`. On `reason: "quota"`, drop the oldest entries and retry with a smaller payload; cap the attempts so you stay under the 30 requests / 10 seconds rate limit.

```ts
type StorageSetResult = { ok: true } | { ok: false; reason: "quota" };

interface AppState {
  version: 1;
  glasses: number;
  history: Array<{ day: string; count: number }>;
}

const KEY = "app.state.v1";
const MAX_VALUE_CHARS = 65_536;

async function saveState(state: AppState): Promise<boolean> {
  for (let attempt = 0; attempt < 5; attempt++) {
    // JSON.stringify throws TypeError on circular references or BigInt.
    const value = JSON.stringify(state);
    if (typeof value !== "string" || value.length > MAX_VALUE_CHARS) {
      if (state.history.length === 0) {
        throw new Error("State exceeds the 65,536-character value limit");
      }
      state.history.shift(); // Single value too large: shrink before calling the bridge.
      continue;
    }

    const result = (await window.aksa.request({
      method: "storage.set",
      params: { key: KEY, value },
    })) as StorageSetResult;

    if (result.ok) return true;
    if (result.reason !== "quota" || state.history.length === 0) return false;

    state.history.shift(); // Drop the oldest entry, then retry.
  }
  return false;
}
```

If pruning one key is not enough, call `storage.remove` on obsolete keys (for example `draft` or old day keys) and retry the save. `storage.remove` succeeds even when the key is absent, so cleanup is safe to repeat.

> [!WARNING] Do Not Treat A Full Quota As A Rejection
> A `try/catch` around `storage.set` will not catch a full store. Check `result.ok === false && result.reason === "quota"` explicitly; only `-32602`, `4200`, and `4290` reject the Promise.

## Designing Around Them

- **Save in one value, not many.** Keep your state as one JSON object under one key. It takes a single bridge call and cannot be half written.
- **Serialize before saving.** Pass `JSON.stringify(state)` (checking for `TypeError` and the 65,536-character limit), never an object, `undefined`, or a function.
- **Save on change, not on a timer.** Thirty calls in ten seconds is plenty for a person tapping, and too few for a polling loop.
- **Treat a full quota as normal.** Show a clear message and drop the oldest history entries first.
- **Stay small.** A typical starter app is 40 to 160 KB. Treat 2 MB as a ceiling, not a target.

## HTTP Rate Limits and Backoff

When calling Aksa HTTP endpoints (such as agent or API routes), responses include standard rate-limit headers so clients can pace requests before hitting a limit:

| Header | Meaning |
|---|---|
| `X-RateLimit-Limit` | Maximum number of requests allowed in the current window. |
| `X-RateLimit-Remaining` | Number of requests remaining in the current window. |
| `X-RateLimit-Reset-After` | Seconds until the current rate-limit window resets. |
| `Retry-After` | Seconds to wait before retrying (included on `429` responses). |

### `429 Too Many Requests` Payload

When a client exceeds the rate limit, the server responds with HTTP `429 Too Many Requests` and a JSON error payload:

```json
{
  "error": {
    "code": "rate_limited",
    "message": "Too many requests. Please retry after the indicated delay.",
    "retryAfter": 5
  }
}
```

### Retry with Exponential Backoff (TypeScript)

Respect `Retry-After` when present, and fall back to exponential backoff with jitter for transient `429` responses:

```ts
async function fetchWithBackoff(
  url: string,
  init?: RequestInit,
  maxRetries = 3,
): Promise<Response> {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const res = await fetch(url, init);
    if (res.status !== 429 || attempt === maxRetries) {
      return res;
    }

    const retryAfter = Number(res.headers.get("Retry-After"));
    const baseDelayMs = Number.isFinite(retryAfter) && retryAfter > 0
      ? retryAfter * 1000
      : 1000 * 2 ** attempt;
    const jitterMs = Math.floor(Math.random() * 250);

    await new Promise((resolve) => setTimeout(resolve, baseDelayMs + jitterMs));
  }

  throw new Error("Unreachable");
}
```

> [!CHECKPOINT] Checkpoint
> - Bundle is a single `index.html` under 2 MB (typical starter apps are 40–160 KB).
> - App state is stored under one key and saved on user action rather than on a polling timer.
> - Serialized values are strings within 65,536 characters, and `JSON.stringify` errors are caught before calling the bridge.
> - Both soft storage quota (`{ ok: false, reason: "quota" }`) and `429` / `4290` rate limits are handled gracefully.

See also [Error Codes](/docs/mini-apps/reference/error-codes), [Storage And Context](/docs/mini-apps/bridge/storage-and-context), and [Automatic Checks](/docs/mini-apps/reference/automatic-checks).
