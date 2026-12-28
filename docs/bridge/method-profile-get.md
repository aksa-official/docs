---
title: profile.get
tab: bridge
group: Actions And Identity
order: 31
pitch: Reads the person's name, username and photo, with consent.
generated: true
---

`profile.get` returns the signed-in user's display name, Aksa username, and profile photo URL—exactly the three fields shown on the consent sheet.

> [!WARNING] Not Open Yet
> The `profile.basic` scope is not open to developer apps yet. Sensitive permissions are rolling out step by step; for now, apps can use check-in and calendar scopes. Submissions declaring `profile.basic` are rejected, and calls on device return error `4200`.

| Property | Value |
|---|---|
| Scope | `profile.basic` |
| Who can use it | Verified developers (when open) |
| Status | Reserved: answers `4200` for developer apps |

## Parameters

None. Omit `params` or pass `{}`.

## Result

| Field | Type | Description |
|---|---|---|
| `name` | string or null | The display name. |
| `username` | string or null | The Aksa username. |
| `photo` | string or null | A profile photo URL. |

## Errors

| Code | When | Recommended action |
|---|---|---|
| `4001` | The person denied consent, now or earlier. | Render a generic greeting and continue without profile data. |
| `4200` | Scope is not open for developer apps today. | Catch `4200` and use a fallback UI. |
| `4290` | More than 30 requests in 10 seconds. | Cache profile fields for the session. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
try {
  const profile = await window.aksa.request({ method: "profile.get" });
  greeting.textContent = profile.name ? `Hello, ${profile.name}` : "Hello";
} catch (err) {
  if (err.code === 4001 || err.code === 4200) {
    greeting.textContent = "Hello";
  }
}
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "method": "profile.get",
  "params": {}
}
```

### JSON-RPC Response Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "result": {
    "name": "Amina",
    "username": "amina",
    "photo": "https://cdn.aksa.app/avatars/amina.jpg"
  }
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 15,
  "error": {
    "code": 4200,
    "message": "Scope profile.basic is not open to developer apps"
  }
}
```

> [!TIP] Design A Name-Optional UI
> Build your greeting and empty states so they look finished without a name, username, or photo. That keeps your app ready for both denied consent (`4001`) and the current reserved state (`4200`).

> [!CHECKPOINT] Before Requesting Profile Data
> - Do not declare `profile.basic` in `manifest.json` while the scope is closed—submissions that include it are rejected.
> - Always wrap `profile.get` in `try/catch` and handle both `4001` and `4200` with a neutral fallback greeting.

## Notes

- The first call opens a consent sheet. A denial is remembered and reported as `4001`.
- Granting `profile.basic` also allows [context.get](/docs/mini-apps/bridge/method-context-get) to return your per-app `userId`.
- Requires a verified developer account. See [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) and [Privacy And Personal Data](/docs/mini-apps/policies/privacy-and-personal-data).

## See Also

- [identity.claim](/docs/mini-apps/bridge/method-identity-claim) — Signed per-app identity proof under the same `profile.basic` consent.
- [profile.getEmail](/docs/mini-apps/bridge/method-profile-getemail) — Separate opt-in email scope.
- [context.get](/docs/mini-apps/bridge/method-context-get) — Launch context and per-app `userId`.
- [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) — Which scopes are open for developer apps today.
- [Privacy And Personal Data](/docs/mini-apps/policies/privacy-and-personal-data) — Rules for handling personal data.

## Used By

- [WhatsApp Check-In](/docs/mini-apps/examples/whatsapp-check-in)
