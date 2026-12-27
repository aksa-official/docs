---
title: profile.getEmail
tab: bridge
group: Actions And Identity
order: 33
pitch: Reads the person's email address, with explicit consent, for verified developers only.
generated: true
---

Returns the signed-in user's account email address so you can send receipts, digests, or optional follow-ups. Access requires explicit user consent in a sheet that names your app, and is limited to verified developer accounts.

> [!WARNING] Not Open Yet
> The `profile.email` scope is not open to developer apps yet. Sensitive permissions are rolling out step by step; for now, apps can use check-in and calendar scopes. Submissions declaring `profile.email` are rejected, and calls on device return error `4200`.

| Property | Value |
|---|---|
| Scope | `profile.email` |
| Who can use it | Verified developers (when open) |
| Status | Reserved: answers `4200` for developer apps |

## Parameters

None. Omit `params` or pass `{}`.

## Result

| Field | Type | Description |
|---|---|---|
| `email` | string or null | The account email, or `null` if withheld. |
| `reason` | string | `"developer-not-verified"` when withheld because your account is not verified. |

## Errors

| Code | Meaning | Recommended action |
|---|---|---|
| `4001` | Consent denied | The user declined now or earlier. Continue without email and never block core features. |
| `4200` | Scope not open | `profile.email` is not open to developer apps yet. Catch `4200` and degrade gracefully. |
| `4290` | Rate limited | More than 30 requests in 10 seconds. Request email at most once per session. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
try {
  const res = await window.aksa.request({ method: "profile.getEmail" });
  if (res.email) {
    subscribe(res.email);
  } else if (res.reason === "developer-not-verified") {
    hideEmailFeature();
  }
} catch (err) {
  if (err.code === 4001 || err.code === 4200) hideEmailFeature();
}
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 15,
  "method": "profile.getEmail",
  "params": {}
}
```

### JSON-RPC Response Envelope

Granted:

```json
{
  "jsonrpc": "2.0",
  "id": 15,
  "result": {
    "email": "amina@example.com"
  }
}
```

Withheld because developer verification is inactive:

```json
{
  "jsonrpc": "2.0",
  "id": 16,
  "result": {
    "email": null,
    "reason": "developer-not-verified"
  }
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 17,
  "error": {
    "code": 4200,
    "message": "Scope profile.email is not open to developer apps"
  }
}
```

> [!TIP] Keep Email Optional
> Always let people use your core experience without sharing an email address. While `profile.email` returns `4200`, hide the email prompt entirely rather than showing an error banner.

## Notes

- Every grant and revocation is recorded on the server, visible in your Studio dashboard, and revocable by the user in Settings.
- If your developer standing or the app's live status changes later, the email is automatically withheld again.
- See [Privacy And Personal Data](/docs/mini-apps/policies/privacy-and-personal-data) and [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes).

## Used By

No starter app calls this method yet.
