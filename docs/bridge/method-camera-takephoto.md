---
title: camera.takePhoto
tab: bridge
group: Device Methods
order: 35
pitch: Takes a photo with the camera.
generated: true
---

Opens the device camera so the signed-in user can capture a photo inside your mini app. This scope is currently reserved and returns `4200` until it opens to verified developers.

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

> [!TIP] Design A Photo-Optional Flow
> Build check-in and submission screens so they stay useful without a camera capture. That keeps your app ready for both denied consent (`4001`) and the current reserved state (`4200`).

> [!CHECKPOINT] Before Using The Camera
> - Do not declare `camera` in `manifest.json` while the scope is closed—submissions that include it are rejected.
> - Wrap `camera.takePhoto` in `try/catch` and give the user a clear fallback message on `4001` or `4200`.

## Notes

- When `camera` opens, it will require a verified developer and a first-call consent sheet that users can revoke in **Settings > Connected Apps**.
- Only open the camera in response to a direct user tap.

## See Also

- [photos.pick](/docs/mini-apps/bridge/method-photos-pick) — Let the user pick existing photos instead of capturing a new one.
- [actions.checkIn](/docs/mini-apps/bridge/method-actions-checkin) — Record a check-in without requiring camera access.
- [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) — Full scope rollout table and review rules.
- [Privacy And Personal Data](/docs/mini-apps/policies/privacy-and-personal-data) — Rules for handling user media and personal data.

## Used By

No starter app calls this method yet.
