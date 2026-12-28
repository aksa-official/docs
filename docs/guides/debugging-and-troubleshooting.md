---
title: Debugging And Troubleshooting
tab: guides
group: Development Guides
order: 8
pitch: Fix Mini App issues quickly with your AI agent, check_mini_app_live, and Error Codes.
---

If your mini app looks fine in a browser but behaves strangely inside Aksa, it is almost always a security policy, storage, or missing-permission rule. Start by asking your AI agent to inspect your live app—or jump straight to the symptom tables below.

> [!TIP] Fastest Path To A Fix
> 1. Run `check_mini_app_live({ appId })` to rule out status, `ageRating`, or catalog issues.
> 2. Check the exact Bridge error `code` in the table below.
> 3. Confirm you handle both rejected JSON-RPC errors and resolved `{ ok: false }` results.

## Ask Your AI Agent To Diagnose (No Coding Needed)

Connect your agent in **Aksa mobile app -> Settings -> Connect Your Agent** and describe what looks wrong. Your agent can:

- Call `get_mini_app({ appId, includeBundle: true })` to read your current code, version history, and reviewer notes.
- Call `check_mini_app_live({ appId })` to inspect live readiness, registry visibility, and serving health.
- Upload a fixed version with `upload_mini_app_bundle` and report the exact `checks.errors` or `checks.warnings`.

### Example: `check_mini_app_live` Response

```json
{
  "appId": "daily-water-log",
  "status": "live",
  "liveVersion": "1.2.0",
  "ageRating": 0,
  "publicCatalog": false,
  "universalLink": "https://aksaspace.com/app/daily-water-log",
  "checks": {
    "errors": [],
    "warnings": ["publicCatalog is false; app is hidden from /apps"]
  }
}
```

Start with the symptom tables below if you want to diagnose a problem directly. For every Bridge error code, see [Error Codes](/docs/mini-apps/reference/error-codes).

## The Page Works In A Browser But Not In Aksa

| Symptom | Likely cause | What to do |
|---|---|---|
| Buttons do nothing in Aksa | An inline handler such as `onclick="..."`. The host's security policy blocks it. | Use `addEventListener`. The automatic checks flag this. |
| A script or image does not load | An external URL. The policy is `default-src 'none'`. | Embed it in the file. See [Security Rules](/docs/mini-apps/reference/security-rules). |
| Saved data is gone after reopening | You used `localStorage` in a sandbox where it may not persist. | Save through `storage.set`. See [storage.set](/docs/mini-apps/bridge/storage-set). |
| `fetch` fails | No network origin is declared. | Declare it in `data.network.allow`, and expect review. |

## A Bridge Call Fails

| Code | Meaning | Recommended action |
|---|---|---|
| `-32601` | The host does not know the method. | Feature-check and fall back for older Aksa versions. |
| `-32602` | A parameter is wrong. | Check types, required fields, and limits on the method's page. |
| `4001` | The person said no. | Hide the feature. Do not ask again in a loop. |
| `4200` | Not available here. | Use a fallback. Reserved methods always answer this today. |
| `4290` | Too many requests. | Debounce saves and keep calls under 30 per 10 seconds. |

### Example Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "error": {
    "code": 4001,
    "message": "User denied permission for actions.checkin"
  }
}
```

### Example Cancellation Result (`ok: false`)

```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "result": {
    "ok": false,
    "reason": "cancelled"
  }
}
```

> [!NOTE] Catch Both Rejections And `ok: false`
> Some methods (like `actions.checkIn` and `stars.spend`) resolve with `{ ok: false }` for expected user cancellations, while transport, parameter, and rate-limit failures reject with a JSON-RPC error object. See [Handle Errors Gracefully](/docs/mini-apps/guides/handle-errors-gracefully).

## The Person Is Not In An Action

`context.get` returns an `actionId` only when the app was opened from an Action. If it is missing, the person opened the app from somewhere else. Let them use the app, and show how to link an Action instead of failing.

```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "result": {
    "actionId": null,
    "theme": "light",
    "locale": "en"
  }
}
```

## Live Serving & Listing Issues

| Symptom | Likely cause | What to do |
|---|---|---|
| Universal link says unavailable | App is `unlisted` (unpublished), `suspended`, or lacks an approved `liveVersion` + `ageRating`. | Ask your agent to run `check_mini_app_live({ appId })` and check **Applications -> Settings** in Developer Studio. |
| Wrong link shared outside Aksa | Shared `apps.aksaspace.com/app/<id>` (serve origin) instead of `aksaspace.com/app/<id>`. | Always share `https://aksaspace.com/app/<id>` or your `/apps/<id>` catalog page. |
| App missing from `/apps` catalog | **Show In Public Catalog** is off (`publicCatalog` defaults to `false` via MCP), or the app is not currently `live` with an `ageRating`. | Enable **Show In Public Catalog** in **Applications -> Settings**. |

> [!CHECKPOINT] Before Asking For Help
> - Run `check_mini_app_live({ appId })` and confirm `checks.errors` is empty.
> - Confirm your `manifest.version` matches the version you tested on device.
> - Note the exact JSON-RPC error `code` and `message` if a Bridge call failed.

## Verification Checklist

- Run `check_mini_app_live({ appId })` via MCP before and after publishing.
- Open the page as a plain file to check layout at 390 pixels wide. `AksaMini` falls back to the browser; direct bridge calls reject with `code: "no_host"`.
- Test with data from an older version. Clear your storage once, and once keep an old save, and check that both work.
- Once live, scan the QR code in **Applications -> Test On Device** to verify on a real phone.

## See Also

- [Automatic Checks](/docs/mini-apps/reference/automatic-checks) — Read the exact check that blocked your upload or submit.
- [Error Codes](/docs/mini-apps/reference/error-codes) — Full reference for Bridge and JSON-RPC error codes.
- [Handle Errors Gracefully](/docs/mini-apps/guides/handle-errors-gracefully) — Patterns for handling rejections and `{ ok: false }` results.
- [Examples](/docs/mini-apps/examples/examples-overview) — Compare your app with a working blueprint.
