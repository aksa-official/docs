---
title: identity.claim
tab: bridge
group: Actions And Identity
order: 32
pitch: Gives your own server a signed proof of the person's per-app identity.
generated: true
---

Returns a claim signed by Aksa that carries only the per-app pseudonym, so your backend can verify who is calling without an Aksa login.

> [!WARNING] Not Open Yet
> The `profile.basic` scope is not open to developer apps yet. We are opening sensitive permissions step by step. For now apps can use check-in and calendar. A submission that declares it is rejected, and the phone refuses the method for developer apps with error `4200`. Opening soon.

| Property | Value |
|---|---|
| Scope | `profile.basic` |
| Who can use it | Not open yet (opening soon) |
| Status | Not open yet: answers `4200` for developer apps |

## Parameters

None. Send no `params`, or an empty object.

## Result

| Field | Type | Description |
|---|---|---|
| `claim` | string or null | The signed claim. `null` while the server route is not active, or when it cannot be fetched. |
| `signature` | string | Present with a claim. |
| `verifyKey` | string | The public key that checks the signature. Present with a claim. |

## Errors

| Code | When |
|---|---|
| `4001` | The person said no, now or earlier. |
| `4200` | Always for developer apps today: the scope is not open yet. |
| `4290` | More than 30 requests in 10 seconds. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
const c = await window.aksa.request({ method: "identity.claim" });
if (c.claim) await fetch("/your-backend", { method: "POST", body: JSON.stringify(c) });
```

## Notes

- It runs under the same consent as `profile.get`.
- The server route is switched off until activation, so today the honest result is `{ claim: null }`. Do not treat that as an error.
- Your own backend needs a network origin declared in `data.network.allow`, and it is reviewed.

## Used By

No starter app calls this method yet.
