---
title: location.getCurrent
tab: bridge
group: Device Methods
order: 37
pitch: Reads the current location while the app is open.
generated: true
---

Returns the device's current location while the user has your mini app open in the foreground.

> [!WARNING] Not Open Yet
> The `location.foreground` scope is not open to developer apps yet. Sensitive permissions are rolled out step by step; today apps can use check-in and calendar scopes. Submissions declaring `location.foreground` are rejected, and calls from developer apps return error `4200`.

| Property | Value |
|---|---|
| Scope | `location.foreground` |
| Who can use it | Verified developers (when open) |
| Status | Not open yet: answers `4200` for developer apps |

## Parameters

Parameters are finalized when the `location.foreground` scope opens to developer apps.

## Result

The response shape is finalized when the `location.foreground` scope opens to developer apps.

## Errors

| Code | Meaning | Recommended action |
|---|---|---|
| `4001` | Consent denied | The user declined location access now or earlier. Offer a manual city or region picker. |
| `4200` | Not available | Returned for all developer apps today while `location.foreground` is closed. Fall back to manual selection. |
| `4290` | Rate limited | More than 30 requests in 10 seconds. Wait before retrying. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
async function getUserLocation() {
  try {
    return await window.aksa.request({ method: "location.getCurrent" });
  } catch (err) {
    if (err.code === 4200) {
      // Scope is not open yet; let the user pick a city manually.
      openCityPicker();
      return null;
    }
    if (err.code === 4001) {
      showNotice("Location permission was declined.");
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
  "id": 17,
  "method": "location.getCurrent",
  "params": {}
}
```

### Error Envelope Today

```json
{
  "jsonrpc": "2.0",
  "id": 17,
  "error": {
    "code": 4200,
    "message": "Scope location.foreground is not open to developer apps"
  }
}
```

## Notes

- Do not declare `location.foreground` in your submission manifest while the scope is closed, or review will reject the build.
- When `location.foreground` opens, it will require a verified developer and a first-call consent sheet that users can revoke in Settings > Connected Apps.
- See [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) for the full rollout table.

## Used By

- [Sholat Tracker](/docs/mini-apps/examples/sholat-tracker)
