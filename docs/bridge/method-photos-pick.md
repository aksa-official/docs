---
title: photos.pick
tab: bridge
group: Device Methods
order: 36
pitch: Lets the person pick photos.
generated: true
---

Opens the system photo picker so the signed-in user can choose specific photos to share with your mini app. Your app never receives broad access to the user's photo library.

> [!WARNING] Not Open Yet
> The `photos.pick` scope is not open to developer apps yet. Sensitive permissions are rolled out step by step; today apps can use check-in and calendar scopes. Submissions declaring `photos.pick` are rejected, and calls from developer apps return error `4200`.

| Property | Value |
|---|---|
| Scope | `photos.pick` |
| Who can use it | Verified developers (when open) |
| Status | Not open yet: answers `4200` for developer apps |

## Parameters

Parameters are finalized when the `photos.pick` scope opens to developer apps.

## Result

The response shape is finalized when the `photos.pick` scope opens to developer apps.

## Errors

| Code | Meaning | Recommended action |
|---|---|---|
| `4001` | Consent denied | The user declined photo access now or earlier. Keep the flow working without an attachment. |
| `4200` | Not available | Returned for all developer apps today while `photos.pick` is closed. Hide or disable photo selection cleanly. |
| `4290` | Rate limited | More than 30 requests in 10 seconds. Wait before retrying. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
async function selectPhotos() {
  try {
    return await window.aksa.request({ method: "photos.pick" });
  } catch (err) {
    if (err.code === 4200) {
      // Scope is not open yet; continue without photo upload.
      showNotice("Photo selection is not available yet.");
      return [];
    }
    if (err.code === 4001) {
      showNotice("Photo access was declined.");
      return [];
    }
    throw err;
  }
}
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 18,
  "method": "photos.pick",
  "params": {}
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 18,
  "error": {
    "code": 4200,
    "message": "Scope photos.pick is not open to developer apps"
  }
}
```

> [!TIP] Keep Attachments Optional
> Design forms and proof screens so submitting without a photo works cleanly. Returning an empty array on `4001` or `4200` prevents broken UI state.

> [!CHECKPOINT] Before Opening The Photo Picker
> - Do not declare `photos.pick` in `manifest.json` while the scope is closed—submissions that include it are rejected.
> - Wrap `photos.pick` in `try/catch` and handle both `4001` and `4200` by keeping the flow usable without an attachment.

## Notes

- When `photos.pick` opens, it will require a verified developer and a first-call consent sheet that users can revoke in **Settings > Connected Apps**.
- The system picker shares only the photos the user explicitly selects.

## See Also

- [camera.takePhoto](/docs/mini-apps/bridge/method-camera-takephoto) — Capture a new photo directly with the device camera.
- [actions.checkIn](/docs/mini-apps/bridge/method-actions-checkin) — Record a check-in without requiring photo access.
- [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) — Full scope rollout table and review rules.
- [Privacy And Personal Data](/docs/mini-apps/policies/privacy-and-personal-data) — Rules for handling user media and personal data.

## Used By

No starter app calls this method yet.
