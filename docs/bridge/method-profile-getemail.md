---
title: profile.getEmail
tab: bridge
group: Actions And Identity
order: 33
pitch: Reads the person's email address, with explicit consent, for verified developers only.
generated: true
---

Returns the account email only when the person agreed in a sheet that names your app (it does not name the developer yet), and your developer account is currently verified.

> [!WARNING] Not Open Yet
> The `profile.email` scope is not open to developer apps yet. We are opening sensitive permissions step by step. For now apps can use check-in and calendar. A submission that declares it is rejected, and the phone refuses the method for developer apps with error `4200`. Opening soon.

| Property | Value |
|---|---|
| Scope | `profile.email` |
| Who can use it | Not open yet (opening soon) |
| Status | Not open yet: answers `4200` for developer apps |

## Parameters

None. Send no `params`, or an empty object.

## Result

| Field | Type | Description |
|---|---|---|
| `email` | string or null | The email, or `null`. |
| `reason` | string | `developer-not-verified` when the email was withheld because your account is not verified. |

## Errors

| Code | When |
|---|---|
| `4001` | The person said no, now or earlier. |
| `4200` | Always for developer apps today: the scope is not open yet. |
| `4290` | More than 30 requests in 10 seconds. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
const r = await window.aksa.request({ method: "profile.getEmail" });
if (r.email) subscribe(r.email);
```

## Notes

- The grant is recorded on the server, listed in your Studio dashboard and logged. It is revocable in Settings.
- If your developer standing or the app's live status changes later, the email is withheld again.
- See [User Identity And Email](/docs/mini-apps/reference/user-identity-and-email).

## Used By

No starter app calls this method yet.
