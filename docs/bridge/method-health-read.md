---
title: health.read
tab: bridge
group: Device Methods
order: 41
pitch: Reads steps and activity (read only).
generated: true
---

Reads steps and activity data from Apple Health or Health Connect in read-only mode.

> [!WARNING] Not Open Yet
> The `health.read` scope is not open to developer apps yet. Sensitive permissions are rolled out step by step; today apps can use check-in and calendar scopes. Submissions declaring `health.read` are rejected, and calls from developer apps return error `4200`.

| Property | Value |
|---|---|
| Scope | `health.read` |
| Who can use it | Verified developers (when open) |
| Status | Not open yet: answers `4200` for developer apps |

## Parameters

Parameters are finalized when the `health.read` scope opens to developer apps.

## Result

The response shape is finalized when the `health.read` scope opens to developer apps.

## Errors

| Code | Meaning | Recommended action |
|---|---|---|
| `4001` | Consent denied | The user declined health data access now or earlier. Offer manual step or activity entry. |
| `4200` | Not available | Returned for all developer apps today while `health.read` is closed. Fall back to manual logging. |
| `4290` | Rate limited | More than 30 requests in 10 seconds. Wait before retrying. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
async function readDailySteps() {
  try {
    return await window.aksa.request({ method: "health.read" });
  } catch (err) {
    if (err.code === 4200) {
      // Scope is not open yet; let the user enter today's steps manually.
      showManualStepEntry();
      return null;
    }
    if (err.code === 4001) {
      showNotice("Health permission was declined.");
      return null;
    }
    throw err;
  }
}
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 15,
  "method": "health.read",
  "params": {}
}
```

### Error Envelope Today

```json
{
  "jsonrpc": "2.0",
  "id": 15,
  "error": {
    "code": 4200,
    "message": "Scope health.read is not open to developer apps"
  }
}
```

> [!TIP] Keep Manual Logging As Primary
> Design activity and step trackers so manual entry works smoothly on its own. When `health.read` opens, it can pre-fill the input rather than blocking the screen on a permission grant.

> [!CHECKPOINT] Before Using `health.read`
> - Do not declare `health.read` in `manifest.json` while the scope is closed—submissions that include it are rejected.
> - Wrap calls in `try/catch` and fall back to manual step or activity entry on both `4001` and `4200`.

## Notes

- Do not declare `health.read` in your submission manifest while the scope is closed, or review will reject the build.
- When `health.read` opens, it will require a verified developer and a first-call consent sheet that users can revoke in **Settings > Connected Apps**.
- See [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) for the full rollout table.

## See Also

- [actions.checkIn](/docs/mini-apps/bridge/method-actions-checkin) — Record a completed daily check-in after logging steps.
- [storage.set](/docs/mini-apps/bridge/method-storage-set) — Persist manually logged step counts locally on the device.
- [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) — Full scope rollout table and review rules.
- [Privacy And Personal Data](/docs/mini-apps/policies/privacy-and-personal-data) — Rules for handling sensitive health and activity data.

## Used By

- [Daily Steps](/docs/mini-apps/examples/daily-steps)
