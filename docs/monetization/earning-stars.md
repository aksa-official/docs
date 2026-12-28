---
title: Earning Stars
tab: monetization
group: Stars Economy
order: 10
pitch: How Stars reach your creator balance, and what Aksa does and does not promise about them.
---

**Stars** work like a creator tip jar inside Aksa. Supporters send Stars from their purchase balance as a gift or thank-you, and every earned Star lands in your **creator balance** for future payout.

> [!WARNING] Coming Soon
> Earnings and payouts are not available yet. You cannot earn or cash out Stars from a mini app today. This page describes the planned model, which may change before launch.

## Two Balances

| Balance | Whose it is | What it can do |
|---|---|---|
| Purchase balance | A person who bought Stars | Spend Stars on gifts. It is closed loop: it cannot be cashed out or sent to someone else. |
| Creator balance | A creator who earned or received Stars | Can be paid out to an Indonesian bank account once it reaches 1,000 available Stars (when payouts open). |

You can see your creator balance in the **Earnings** tab of the [Developer Studio](/developers/apps). Gifted Stars stay in a rolling 21-day holding period before they become available for payout. See [Holding Period And Payouts](/docs/mini-apps/monetization/holding-period-and-payouts).

## Example Creator Flow

```js
// Spend Stars inside your mini app (only when monetization opens).
try {
  const res = await window.aksa.request({
    method: "stars.spend",
    params: {},
  });
  if (res.ok) showThankYou();
} catch (err) {
  if (err && err.code === 4200) showComingSoonBanner();
}
```

### JSON-RPC Request Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "method": "stars.spend",
  "params": {}
}
```

### JSON-RPC Response Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "result": {
    "ok": true
  }
}
```

### JSON-RPC Error Envelope

```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "error": {
    "code": 4200,
    "message": "Not available on this phone"
  }
}
```

> [!CHECKPOINT] No External Payments Or Ads
> Stars is the only monetization path allowed in Aksa mini apps. Do not embed third-party payment SDKs, crypto wallets, or ad networks.

> [!WARNING] Stars Are Not A Promise Of Income
> Aksa sets the rules for Stars and can reverse Stars determined to come from fraud, automation, self-dealing, or technical errors. Do not build a business that relies on a fixed payout rate.

## Related

- [Stars In Your App](/docs/mini-apps/monetization/stars-in-your-app) — How your mini app calls `stars.spend`.
- [Holding Period And Payouts](/docs/mini-apps/monetization/holding-period-and-payouts) — When held Stars become withdrawable.
- [Bank Account And Requests](/docs/mini-apps/monetization/bank-account-and-requests) — Supported Indonesian banks and verification.
- [Payments And Ads](/docs/mini-apps/policies/payments-and-ads) — Full monetization policy.
