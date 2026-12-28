---
title: contacts.pick
tab: bridge
group: Device Methods
order: 38
pitch: Lets the person pick a contact.
generated: true
---

Opens the system contact picker so the user can choose a single contact to share with your app. Your app never receives the full address book.

> [!WARNING] Not Open Yet
> The `contacts.pick` scope is not open to developer apps yet. Sensitive permissions are rolled out step by step; today apps can use check-in and calendar scopes. Submissions declaring `contacts.pick` are rejected, and calls from developer apps return error `4200`.

| Property | Value |
|---|---|
| Scope | `contacts.pick` |
| Who can use it | Verified developers (when open) |
| Status | Not open yet: answers `4200` for developer apps |

## Parameters

Parameters are finalized when the `contacts.pick` scope opens to developer apps.

## Result

The response shape is finalized when the `contacts.pick` scope opens to developer apps.

## Errors

| Code | Meaning | Recommended action |
|---|---|---|
| `4001` | Consent denied | The user declined contact access now or earlier. Offer manual text input instead. |
| `4200` | Not available | Returned for all developer apps today while `contacts.pick` is closed. Fall back to manual entry. |
| `4290` | Rate limited | More than 30 requests in 10 seconds. Wait before retrying. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
async function pickContact() {
  try {
    return await window.aksa.request({ method: "contacts.pick" });
  } catch (err) {
    if (err.code === 4200) {
      // Scope is not open yet; let the user enter a name or handle manually.
      openManualContactInput();
      return null;
    }
    if (err.code === 4001) {
      showNotice("Contact access was declined.");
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
  "id": 14,
  "method": "contacts.pick",
  "params": {}
}
```

### Error Envelope Today

```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "error": {
    "code": 4200,
    "message": "Scope contacts.pick is not open to developer apps"
  }
}
```

> [!TIP] Support Manual Entry First
> Build contact-related forms so typing a name, handle, or phone number works without `contacts.pick`. That keeps your app shippable today and resilient if a user declines permission later.

> [!CHECKPOINT] Before Using `contacts.pick`
> - Do not declare `contacts.pick` in `manifest.json` while the scope is closed—submissions that include it are rejected.
> - Wrap calls in `try/catch` and handle both `4001` and `4200` with a manual entry fallback.

## Notes

- Do not declare `contacts.pick` in your submission manifest while the scope is closed, or review will reject the build.
- When `contacts.pick` opens, it will require a verified developer and a first-call consent sheet that users can revoke in **Settings > Connected Apps**.
- See [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) for the full rollout table.

## See Also

- [share.open](/docs/mini-apps/bridge/method-share-open) — Share text with any contact via the system share sheet without needing address book access.
- [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) — Full scope rollout table and review rules.
- [Privacy And Personal Data](/docs/mini-apps/policies/privacy-and-personal-data) — Rules for handling personal and contact data.

## Used By

No starter app calls this method yet.
