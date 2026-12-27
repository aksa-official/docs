---
title: Stars In Your App
tab: monetization
group: Stars Economy
order: 11
pitch: How your page asks a person for Stars, and who confirms and records it.
---

Mini apps never handle credit cards, balances, or payment screens. When you want to accept a tip or Star gift, your page simply **asks Aksa** to open its native confirmation sheet—Aksa handles the user prompt, the transfer, and the receipt.

## The Bridge Method

`stars.spend` is an open method: it needs no scope in your manifest and any developer can call it.

1. Your page calls `stars.spend` with empty `params`.
2. Aksa displays its own confirmation sheet in the wallet style. Your page cannot customize or bypass it.
3. If the person confirms, Aksa moves the Stars from their purchase balance to your creator balance and records the ledger entry.
4. Your page receives the outcome. A transfer only happened when `ok` is `true`.

### Request (Bridge SDK)

```js
try {
  const res = await window.aksa.request({ method: "stars.spend", params: {} });
  if (res.ok) {
    showThankYou();
  }
} catch (err) {
  if (err && err.code === 4200) {
    hideStarsOffer();
  }
}
```

### Possible Responses

| Result | Example Payload | Meaning | What Your App Should Do |
| --- | --- | --- | --- |
| Confirmed | `{ "ok": true }` | The person confirmed and the server accepted the transfer. | Show a brief thank-you state. |
| Declined / unavailable | `{ "ok": false }` | The person closed the sheet, is signed out, or is a minor account. | Return quietly to the normal screen. |
| Unsupported host | Error `4200` | The current host version does not support `stars.spend`. | Hide the Stars button for this session. |

```json
{
  "ok": true
}
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 10,
  "method": "stars.spend",
  "params": {}
}
```

### JSON-RPC Response Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 10,
  "result": {
    "ok": true
  }
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 10,
  "error": {
    "code": 4200,
    "message": "Not available on this phone"
  }
}
```

For the full method specification, see [stars.spend](/docs/mini-apps/bridge/method-stars-spend).

> [!NOTE] The Host Owns The Sheet
> The page passes empty params and the host owns the confirmation sheet, the preset amounts, and the server call. Always keep your app fully usable when `stars.spend` returns `ok: false` or `4200`.

## Design It Well

- Offer Stars as a thank-you **after** the person got value, not as a paywall in front of the app.
- Never block a daily check-in behind a Star gift.
- Expect "no": closing the sheet is a normal outcome and should never trigger an error banner.

> [!CHECKPOINT] Before You Ship
> Test that declining the Stars sheet (or receiving `4200`) leaves your check-in flow intact and hides or resets the offer cleanly.

See [Earning Stars](/docs/mini-apps/monetization/earning-stars) for where the Stars go, [Holding Period And Payouts](/docs/mini-apps/monetization/holding-period-and-payouts) for payout timing, and [Payments And Ads](/docs/mini-apps/policies/payments-and-ads) for monetization rules.
