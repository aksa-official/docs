---
title: Error Codes
tab: reference
group: Runtime
order: 20
pitch: Every error a bridge call can fail with, and how to handle it.
generated: true
---

Bridge errors are how the Aksa app tells your Mini App that a call could not finish—for example, when a person declines a permission, a phone lacks a feature, or an app sends too many requests at once. Think of each error code like a polite road sign: it tells your app whether to hide a button, wait a moment, or show a calm message. Every rejected call gives you a numeric `code` and a human-readable `message`. Always branch on `code` in your logic; treat `message` as log output only.

## Error Envelope

Every rejected bridge call uses the standard JSON-RPC 2.0 error envelope. When using `window.aksa.request`, the host unwraps `error` and rejects the returned Promise with `{ code, message }`.

### JSON-RPC Error Envelope (`4290` Rate Limited)

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "error": {
    "code": 4290,
    "message": "Too many requests"
  }
}
```

### JSON-RPC Error Envelope (`4001` Consent Denied)

```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "error": {
    "code": 4001,
    "message": "The person did not allow this"
  }
}
```

### JSON-RPC Error Envelope (`4200` Unavailable)

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "error": {
    "code": 4200,
    "message": "Not available on this phone"
  }
}
```

### JSON-RPC Error Envelope (`-32602` Invalid Params)

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "error": {
    "code": -32602,
    "message": "Invalid params"
  }
}
```

```js
try {
  await window.aksa.request({
    method: "storage.set",
    params: { key: "k", value: "v" },
  });
} catch (e) {
  if (e.code === 4200) {
    // Not available on this phone: hide the feature or use a fallback.
  } else if (e.code === 4290) {
    // Too many requests: wait briefly, then retry once.
  } else if (e.code === 4001) {
    // Person declined permission: do not re-prompt.
  } else {
    // Show your own friendly message. Never display raw e.message.
  }
}
```

## Bridge Error Codes

| Code | Message | What it means | Recommended action |
|---|---|---|---|
| `-32700` | Invalid message | The message was not valid JSON or exceeded 64 KB. | Shrink the payload or check serialization. |
| `-32600` | Invalid request | Missing envelope, `id`, or `method` name. | Verify request shape (`id`, `method`, `params`). |
| `-32601` | Unknown method | Host does not recognize the method (older Aksa or typo). | Check method spelling or fall back gracefully. |
| `-32602` | Invalid params | Parameter missing, wrong type, or over its limit. | Validate against the method's parameter table. |
| `4001` | The person did not allow this | Consent declined now or earlier. Remembered until changed in Settings. | Respect the choice; do not retry immediately. |
| `4003` | This page cannot use Aksa | Page origin is not allowed to call the bridge. | Confirm the app is served from an Aksa origin. |
| `4200` | Not available on this phone | Method is reserved, scope is not open yet, hardware unavailable, or listing not live. | Hide or replace the feature cleanly. |
| `4290` | Too many requests | More than 30 requests in 10 seconds from one app. | Back off and space out calls. |
| `-32603` | Something went wrong | Internal handler failure. Nothing was disclosed. | Retry once, then show a calm error state. |

## Submission Rejections

The submit endpoint responds with HTTP `422`, `ok: false`, a `checks.errors` list, and—when a scope is the cause—the code below. These are server responses, not runtime bridge errors.

| Code | Message | What it means |
|---|---|---|
| `scope_not_open` | Scope "<scope>" is not open yet. We are opening sensitive permissions step by step. For now apps can use check-in and calendar. | The manifest declares a scope not yet open to developer apps. Remove it from `manifest.bridge.scopes`. Approving or publishing an older version with that scope returns HTTP `409` with the same code. |

Example HTTP `422` response when submitting a bundle with a closed scope:

```json
{
  "ok": false,
  "code": "scope_not_open",
  "checks": {
    "errors": [
      "Scope \"location.foreground\" is not open yet. We are opening sensitive permissions step by step. For now apps can use check-in and calendar."
    ]
  }
}
```

> [!WARNING] Outside Aksa: String Error Code
> When your page runs in a normal browser without the Aksa host, `AksaMini.call` rejects with `code: "no_host"` (a string). Check for `"no_host"` before comparing numeric error codes.

## Handling Guidelines

- **`4001` and `4200` are normal outcomes, not crashes.** Hide or replace the feature instead of showing a scary error banner.
- **Do not retry `4001`.** The person already decided; they can reverse it later in **Settings > Connected Apps**.
- **`4290` is per app.** The limit is 30 requests per 10 seconds. Batch state updates instead of looping.
- **`ok: false` is a resolved result, not an error.** Methods like `storage.set` report a full quota this way. See [Limits And Quotas](/docs/mini-apps/reference/limits-and-quotas).

> [!TIP] Map Codes To Plain Language
> Keep one small lookup function in your app that translates `4001`, `4200`, `4290`, and `"no_host"` into short, friendly messages written for people. That way every button responds calmly and consistently.

> [!CHECKPOINT] Before You Submit
> Confirm your app handles `4001`, `4200`, `4290`, and `"no_host"` without displaying raw `e.message` text to users.

See also [Handle Errors Gracefully](/docs/mini-apps/guides/handle-errors-gracefully), [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes), and [Debugging And Troubleshooting](/docs/mini-apps/guides/debugging-and-troubleshooting).
