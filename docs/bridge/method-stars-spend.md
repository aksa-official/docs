---
title: stars.spend
tab: bridge
group: Payments
order: 34
pitch: Asks the person to confirm a Star gift or spend in your app.
generated: true
---

Opens the host-owned Aksa wallet sheet so a user can send a Star gift or spend Stars in your app. Your page never sets an amount, item, or recipient—Aksa owns the confirmation sheet, preset amounts, and ledger transfer.

| Property | Value |
|---|---|
| Scope | None (open method) |
| Who can use it | Any developer |
| Status | Available |

> [!NOTE] Keep Core Flows Free
> Stars spending is optional and may be unavailable for signed-out visitors, minor accounts, or builds where Stars are disabled. Never block your app's primary habit loop behind `stars.spend`.

## Parameters

None. Send no `params`, or an empty object.

## Result

| Field | Type | Description |
|---|---|---|
| `ok` | boolean | `true` only when the person confirmed in the Aksa wallet sheet and the server accepted, `false` when cancelled or not eligible. |

## Errors

| Code | Meaning | Recommended action |
|---|---|---|
| `-32602` | Invalid params | Any parameter was sent. This method takes none, so omit `params` or pass `{}`. |
| `4200` | Unavailable | The phone could not open the wallet sheet right now. Hide or disable the Stars offer without blocking the app. |
| `4290` | Rate limited | More than 30 requests in 10 seconds. Disable the button while a request is in flight. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
try {
  const { ok } = await window.aksa.request({ method: "stars.spend" });
  if (ok) showThankYou();
} catch (e) {
  if (e.code === 4200) hideStarsOffer();
}
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 18,
  "method": "stars.spend"
}
```

### JSON-RPC Response Envelope

Confirmed in the Aksa wallet sheet:

```json
{
  "jsonrpc": "2.0",
  "id": 18,
  "result": {
    "ok": true
  }
}
```

Cancelled or ineligible (signed-out visitor, minor account, or Stars disabled):

```json
{
  "jsonrpc": "2.0",
  "id": 19,
  "result": {
    "ok": false
  }
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 20,
  "error": {
    "code": -32602,
    "message": "stars.spend does not accept parameters"
  }
}
```

> [!CHECKPOINT] Before Shipping Stars
> - Confirm your app sends no `params` to `stars.spend`.
> - Handle both `{ "ok": false }` and error code `4200` gracefully without interrupting the user.

> [!TIP] Disable The Button While In Flight
> Disable your Star gift button as soon as the user taps it and re-enable it in `finally`. That prevents accidental double-opens of the wallet sheet and avoids hitting `4290`.

## Notes

- It takes no parameters. A page can never set an amount, an item or a recipient, so any parameter is refused with `-32602`.
- For signed-out visitors, minor accounts, or builds where Stars spending is switched off, the host returns `ok: false` or `4200`. Keep the app useful without it.
- See [Stars In Your App](/docs/mini-apps/monetization/stars-in-your-app).

## See Also

- [Stars In Your App](/docs/mini-apps/monetization/stars-in-your-app) — Product rules for optional Star gifts.
- [Earning Stars](/docs/mini-apps/monetization/earning-stars) — How creators receive Stars from mini apps.
- [Holding Period And Payouts](/docs/mini-apps/monetization/holding-period-and-payouts) — When received Stars become eligible for payout.
- [Error Codes](/docs/mini-apps/reference/error-codes) — Full bridge error code reference.

## Used By

No starter app calls this method yet.
