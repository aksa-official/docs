---
title: profile.get
tab: bridge
group: Actions And Identity
order: 31
pitch: Reads the person's name, username and photo, with consent.
generated: true
---

Returns exactly the three fields the consent sheet names, whatever else the account holds.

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
| `name` | string or null | The display name. |
| `username` | string or null | The Aksa username. |
| `photo` | string or null | A profile photo URL. |

## Errors

| Code | When |
|---|---|
| `4001` | The person said no, now or earlier. |
| `4200` | Always for developer apps today: the scope is not open yet. |
| `4290` | More than 30 requests in 10 seconds. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
const p = await window.aksa.request({ method: "profile.get" });
greeting.textContent = p.name ? "Hello, " + p.name : "Hello";
```

## Notes

- The first call opens the consent sheet. A denial is remembered and reported as `4001`.
- Granting `profile.basic` also lets `context.get` return your per-app `userId`.
- Needs a verified developer. A basic developer cannot declare this scope.

## Used By

- [WhatsApp Check-In](/docs/mini-apps/examples/whatsapp-check-in)
