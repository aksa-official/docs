---
title: photos.pick
tab: bridge
group: Device Methods
order: 36
pitch: Lets the person pick photos.
generated: true
---

Opens the system photo picker so the user can choose specific photos to share with your app. Your app never gets broad library access.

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

### Error Envelope Today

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

## Notes

- Do not declare `photos.pick` in your submission manifest while the scope is closed, or review will reject the build.
- When `photos.pick` opens, it will require a verified developer and a first-call consent sheet that users can revoke in Settings > Connected Apps.
- See [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) for the full rollout table.

## Used By

No starter app calls this method yet.
