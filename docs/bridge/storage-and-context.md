---
title: Storage And Context
tab: bridge
group: Building With The Bridge
order: 4
pitch: Where your app keeps data and what it can learn about where it was opened.
---

When someone closes your app and comes back tomorrow, they expect their progress to still be there. **Storage** is your app's private notebook on the person's device (other apps cannot peek inside), and **Context** is the launch note that tells your app where it was opened—such as which Action or Room started it.

## Storage

Your app gets its own isolated storage space on the person's device. Another mini app cannot read your keys, and your app receives no Aksa cookies or session tokens.

| Method | Scope | What it does |
|---|---|---|
| [`storage.get`](/docs/mini-apps/bridge/method-storage-get) | Open | Reads a stored string value by key. |
| [`storage.set`](/docs/mini-apps/bridge/method-storage-set) | Open | Writes a string value by key. |
| [`storage.remove`](/docs/mini-apps/bridge/method-storage-remove) | Open | Deletes a stored key and its value. |

All three storage methods are **open methods**: no scope declaration in `manifest.json` and no permission prompt.

### Example: Save And Read Progress

```json
// Request: storage.set
{
  "jsonrpc": "2.0",
  "id": "save-1",
  "method": "storage.set",
  "params": {
    "key": "water.glasses",
    "value": "3"
  }
}

// Response (saved)
{
  "jsonrpc": "2.0",
  "id": "save-1",
  "result": {
    "ok": true
  }
}

// Response (quota full — resolves normally, does not reject)
{
  "jsonrpc": "2.0",
  "id": "save-1",
  "result": {
    "ok": false,
    "reason": "quota"
  }
}
```

### Example: Read A Key (`storage.get`)

```json
// Request: storage.get
{
  "jsonrpc": "2.0",
  "id": "get-1",
  "method": "storage.get",
  "params": {
    "key": "water.glasses"
  }
}

// Response (key found)
{
  "jsonrpc": "2.0",
  "id": "get-1",
  "result": {
    "value": "3"
  }
}

// Response (key not set)
{
  "jsonrpc": "2.0",
  "id": "get-1",
  "result": {
    "value": null
  }
}
```

```js
const raw = await window.aksa.request({
  method: "storage.get",
  params: { key: "water.glasses" },
});
// raw => { value: "3" } (or { value: null } when the key is not set)
```

With the [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js) helper, you can read and write JSON objects directly:

```js
await AksaMini.store.setJSON("app.state.v1", { glasses: 3, goal: 8 });
const state = await AksaMini.store.getJSON("app.state.v1", { glasses: 0, goal: 8 });
```

### Example: Remove A Key

```json
// Request: storage.remove
{
  "jsonrpc": "2.0",
  "id": "rm-1",
  "method": "storage.remove",
  "params": {
    "key": "water.glasses"
  }
}

// Response
{
  "jsonrpc": "2.0",
  "id": "rm-1",
  "result": {
    "ok": true
  }
}
```

> [!WARNING] Use The Bridge, Not `localStorage`
> Served mini apps run in a sandboxed WebView where direct DOM storage (`localStorage` / `sessionStorage`) may be cleared or blocked. The [Automatic Checks](/docs/mini-apps/reference/automatic-checks) warn when a page calls `localStorage` directly.

### Key And Value Constraints

All three storage methods share the same key rules: keys must match `^[A-Za-z0-9._:-]{1,128}$` (no spaces, slashes, emoji, or leading/trailing whitespace).

| Method | `key` | `value` | Invalid or missing params | Quota full |
|---|---|---|---|---|
| [`storage.get`](/docs/mini-apps/bridge/method-storage-get) | 1 to 128 characters: `A-Z`, `a-z`, `0-9`, `.`, `_`, `:`, `-` | Not accepted | Rejects with `-32602` (Invalid params) | Read-only; an unset key resolves `{ value: null }` |
| [`storage.set`](/docs/mini-apps/bridge/method-storage-set) | Same | String, up to 65,536 characters | Rejects with `-32602` (Invalid params) | Resolves `{ ok: false, reason: "quota" }` |
| [`storage.remove`](/docs/mini-apps/bridge/method-storage-remove) | Same | Not accepted | Rejects with `-32602` (Invalid params) | Resolves `{ ok: true }`, even when the key is absent |

- **Total quota:** About 256 KB of text across all keys for one app. `storage.set` resolves normally with `{ ok: false, reason: "quota" }` when a write would exceed it—it does not throw. Prune old keys or history and retry; see [Limits And Quotas](/docs/mini-apps/reference/limits-and-quotas) for a TypeScript example.
- **Bridge message ceiling:** One bridge message is 64 KB. Keep serialized values comfortably below 65,536 characters (especially with multi-byte Unicode) so the full JSON-RPC request fits.
- **Key hygiene:** Use short, versioned keys such as `app.state.v1` or `day:2026-12-30` so future schema changes can migrate cleanly.

### JSON Serialization Rules

Storage holds **text only**: `params.value` must be a `string`, and `storage.get` returns `string | null`. Serialize objects with `JSON.stringify` and parse them defensively, or use `AksaMini.store.getJSON` and `AksaMini.store.setJSON` from [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js) (which returns the fallback when a key is missing or holds invalid JSON).

| Input | `JSON.stringify` behavior | What to do |
|---|---|---|
| Plain objects, arrays, strings, finite numbers, booleans, `null` | Produces JSON text | Check the resulting string length before calling `storage.set`. |
| `undefined`, functions, symbols | Omitted from objects; become `null` in arrays; a standalone value returns `undefined` (not a string) | Replace or strip them first. Passing `undefined` as `value` rejects with `-32602`. |
| Circular references, `BigInt` | Throws `TypeError` before the bridge call | Catch locally; break the cycle or convert `BigInt` to a string. |
| `NaN`, `Infinity` | Becomes `null` | Validate numbers before saving. |
| `Date` | ISO-8601 string | Convert back to `Date` after parsing if needed. |
| `Map`, `Set`, class instances | Serialize as `{}` (only own enumerable data properties are included) | Convert explicitly to plain objects or arrays. |

```js
const KEY = "app.state.v1";

function serializeState(state) {
  const text = JSON.stringify(state); // Throws TypeError on circular references or BigInt.
  if (typeof text !== "string") {
    throw new TypeError("State has no JSON representation");
  }
  if (text.length > 65536) {
    throw new RangeError("Value exceeds the 65,536-character limit");
  }
  return text;
}

async function loadState() {
  const { value } = await window.aksa.request({
    method: "storage.get",
    params: { key: KEY },
  });
  if (value === null) return { glasses: 0 };
  try {
    return JSON.parse(value);
  } catch {
    return { glasses: 0 }; // Ignore corrupt or outdated JSON.
  }
}

await window.aksa.request({
  method: "storage.set",
  params: { key: KEY, value: serializeState(await loadState()) },
});
```

> [!TIP] Store State Under One Key
> Keeping your app state as a single JSON object under one key (for example, `app.state.v1`) uses one bridge call per save and avoids half-written updates.

## Context

Call [`context.get`](/docs/mini-apps/bridge/method-context-get) when your app loads to learn who launched it and from where.

```json
// Request: context.get
{
  "jsonrpc": "2.0",
  "id": "ctx-1",
  "method": "context.get",
  "params": {}
}

// Response (opened from an Action)
{
  "jsonrpc": "2.0",
  "id": "ctx-1",
  "result": {
    "v": 1,
    "appId": "water-tracker",
    "userId": null,
    "actionId": "act_9k2mPq7",
    "roomId": "room_3x8vLn2"
  }
}
```

| Field | Type | Description |
|---|---|---|
| `v` | `number` | Current bridge protocol version. |
| `appId` | `string` | Your mini app's identifier. |
| `userId` | `string \| null` | Per-app pseudonymous user ID. Currently `null` until `profile.basic` opens to developer apps. |
| `actionId` | `string \| null` | The Action that launched your app, or `null` if opened directly. |
| `roomId` | `string \| null` | The Room linked to that Action, or `null` if not opened from a Room. |

> [!NOTE] Pseudonymous Identity
> When `profile.basic` becomes available, `userId` is stable for your app only and means nothing in any other mini app.

## Sharing And Closing

Three additional open methods help your app hand control back to the person without requesting permissions:

| Method | What it does |
|---|---|
| [`share.open`](/docs/mini-apps/bridge/method-share-open) | Opens the device share sheet with text up to 16,384 characters. |
| [`clipboard.write`](/docs/mini-apps/bridge/method-clipboard-write) | Copies text (up to 16,384 characters) to the clipboard. |
| [`ui.close`](/docs/mini-apps/bridge/method-ui-close) | Closes the mini app WebView and returns to Aksa. |

> [!CHECKPOINT] Before You Submit
> Confirm your app uses `storage.*` (never `localStorage`), serializes values to strings within 65,536 characters, checks `result.ok === false` for full quota, and handles `context.get` returning `actionId: null` when opened outside an Action.

See also [Actions And Check-In](/docs/mini-apps/bridge/actions-and-check-in), [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes), and [Error Codes](/docs/mini-apps/reference/error-codes).
