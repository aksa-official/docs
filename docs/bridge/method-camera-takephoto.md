---
title: camera.takePhoto
tab: bridge
group: Device Methods
order: 35
pitch: Takes a photo with the camera.
generated: true
---

Opens the device camera and returns the photo taken by the user.

> [!WARNING] Not Open Yet
> The `camera` scope is not open to developer apps yet. Sensitive permissions are rolled out step by step; today apps can use check-in and calendar scopes. Submissions declaring `camera` are rejected, and calls from developer apps return error `4200`.

| Property | Value |
|---|---|
| Scope | `camera` |
| Who can use it | Verified developers (when open) |
| Status | Not open yet: answers `4200` for developer apps |

## Parameters

Parameters are finalized when the `camera` scope opens to developer apps.

## Result

The response shape is finalized when the `camera` scope opens to developer apps.

## Errors

| Code | Meaning | Recommended action |
|---|---|---|
| `4001` | Consent denied | The user declined camera access now or earlier. Fall back to a non-camera flow. |
| `4200` | Not available | Returned for all developer apps today while `camera` is closed. Show a graceful fallback. |
| `4290` | Rate limited | More than 30 requests in 10 seconds. Wait before retrying. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
async function captureProofPhoto() {
  try {
    return await window.aksa.request({ method: "camera.takePhoto" });
  } catch (err) {
    if (err.code === 4200) {
      // Camera scope is not open yet for developer apps.
      showNotice("Photo capture is not available yet.");
      return null;
    }
    if (err.code === 4001) {
      showNotice("Camera permission was declined.");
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
  "id": 9,
  "method": "camera.takePhoto"
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "error": {
    "code": 4200,
    "message": "Scope camera is not open to developer apps"
  }
}
```

## Notes

- Do not declare `camera` in your submission manifest while the scope is closed, or review will reject the build.
- When `camera` opens, it will require a verified developer and a first-call consent sheet that users can revoke in Settings > Connected Apps.
- See [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) for the full rollout table.

## Used By

No starter app calls this method yet.
