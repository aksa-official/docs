---
title: bridge.version
tab: bridge
group: Core Methods
order: 20
pitch: Asks the host which bridge version it speaks.
generated: true
---

Returns the bridge protocol version supported by the host app. Use it to feature-check before relying on newer bridge methods or optional capabilities.

> [!NOTE] Open Method
> `bridge.version` requires no manifest scope and triggers no consent sheet. You can call it immediately when your page loads.

| Property | Value |
|---|---|
| Scope | None (open method) |
| Who can use it | Any developer |
| Status | Available |

## Parameters

None. Send no `params`, or an empty object (`{}`).

## Result

| Field | Type | Description |
|---|---|---|
| `v` | number | The bridge protocol version spoken by the host (`1` today). |

## Errors

| Code | Meaning | Recommended action |
|---|---|---|
| `-32601` | Method not found | Treat the host as older than v1 and show a fallback experience. |
| `4290` | Rate limited | More than 30 requests in 10 seconds. Cache the version once per session. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
async function getBridgeVersion() {
  try {
    const { v } = await window.aksa.request({ method: "bridge.version" });
    return v;
  } catch (err) {
    if (err.code === -32601) return 0;
    throw err;
  }
}

const version = await getBridgeVersion();
if (version < 1) showFallback();
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "bridge.version",
  "params": {}
}
```

### JSON-RPC Response Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "v": 1
  }
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "error": {
    "code": -32601,
    "message": "Method not found"
  }
}
```

> [!TIP] Cache Once Per Session
> Call `bridge.version` once during app initialization and store the result in memory. Re-checking before every bridge call wastes your rate limit and adds unnecessary latency.

## Notes

- Call `bridge.version` once at startup and cache the result instead of polling it before every request.
- Every method also fails with `-32601` on a host that does not recognize it, so you can combine version checks with graceful error handling.
- Pair this with [context.get](/docs/mini-apps/bridge/method-context-get) when your app needs both host capability info and launch context.

## See Also

- [context.get](/docs/mini-apps/bridge/method-context-get) — Inspect `appId`, `actionId`, and `roomId` launch context.
- [Error Codes](/docs/mini-apps/reference/error-codes) — Full list of bridge error codes including `-32601` and `4290`.
- [Bridge Overview](/docs/mini-apps/bridge/bridge-overview) — How mini apps talk to the Aksa host over JSON-RPC.

## Used By

No starter app calls this method yet.
