---
title: identity.claim
tab: bridge
group: Actions And Identity
order: 32
pitch: Gives your own server a signed proof of the person's per-app identity.
generated: true
---

Returns a signed claim from Aksa containing only the user's per-app pseudonym. Send it to your backend to verify who is calling without requiring a separate Aksa login flow.

> [!WARNING] Not Open Yet
> The `profile.basic` scope is not open to developer apps yet. Sensitive permissions are rolled out step by step; today apps can use check-in and calendar scopes. Submissions declaring `profile.basic` are rejected, and calls from developer apps return error `4200`.

| Property | Value |
|---|---|
| Scope | `profile.basic` |
| Who can use it | Verified developers (when open) |
| Status | Not open yet: answers `4200` for developer apps |

## Parameters

None. Send no `params`, or an empty object (`{}`).

## Result

| Field | Type | Description |
|---|---|---|
| `claim` | string or null | The signed claim payload. Returns `null` while the server route is inactive or unavailable. |
| `signature` | string | Cryptographic signature over `claim` (present when `claim` is non-null). |
| `verifyKey` | string | Public key used by your backend to verify `signature` (present when `claim` is non-null). |

## Errors

| Code | Meaning | Recommended action |
|---|---|---|
| `4001` | Consent denied | The user declined profile access now or earlier. Continue in anonymous mode. |
| `4200` | Not available | Returned for all developer apps today while `profile.basic` is closed. |
| `4290` | Rate limited | More than 30 requests in 10 seconds. Cache the claim for your session. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
async function fetchSignedIdentity() {
  try {
    const result = await window.aksa.request({ method: "identity.claim" });
    if (!result.claim) {
      // Honest result when the signing route is inactive.
      return null;
    }
    await fetch("https://api.example.com/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(result),
    });
    return result;
  } catch (err) {
    if (err.code === 4200 || err.code === 4001) return null;
    throw err;
  }
}
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 16,
  "method": "identity.claim",
  "params": {}
}
```

### Inactive Response Shape

```json
{
  "jsonrpc": "2.0",
  "id": 16,
  "result": {
    "claim": null
  }
}
```

### Error Envelope Today

```json
{
  "jsonrpc": "2.0",
  "id": 16,
  "error": {
    "code": 4200,
    "message": "Scope profile.basic is not open to developer apps"
  }
}
```

> [!TIP] Keep Your App Working Offline Or Without A Backend
> Only request `identity.claim` when your own server actually needs to verify a caller. Most habit and check-in apps need only local storage and [actions.checkIn](/docs/mini-apps/bridge/method-actions-checkin).

## Notes

- Runs under the same user consent as [profile.get](/docs/mini-apps/bridge/method-profile-get).
- While the server signing route is inactive, `{ claim: null }` is the expected response—do not treat it as a fatal error.
- Calls to your own backend require declaring the origin in `data.network.allow` in your manifest, which is reviewed during submission.

## See Also

- [profile.get](/docs/mini-apps/bridge/method-profile-get) — Reads name, username, and photo under the same `profile.basic` consent.
- [context.get](/docs/mini-apps/bridge/method-context-get) — Launch context and per-app `userId`.
- [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) — Which scopes are open for developer apps today.
- [Error Codes](/docs/mini-apps/reference/error-codes) — Full bridge error code reference.

## Used By

No starter app calls this method yet.
