---
title: Monetization Overview
tab: monetization
group: Stars Economy
order: 0.5
pitch: How a mini app earns, and how Stars become money.
---

> [!WARNING] Coming Soon
> Earnings and payouts are not available yet. You cannot earn or cash out Stars from a mini app today. This page describes how we plan for them to work, and that plan can change.

A mini app cannot take payments or show ads. The one way it earns is **Stars**: people give Stars to creators they want to thank, or your live app earns 1 Star each time a user completes at least 10 verified check-ins across 7 active days. Earned Stars land in your creator balance and can be cashed out from 1,000 Stars (Rp 10 per Star) in rupiah.

## At A Glance

| Topic | Rule |
|---|---|
| Direct payments & ads | Not allowed in mini apps |
| Creator Stars (gifts) | Users send Stars from their purchase balance |
| Usage milestone | 1 Star per user completing 10 verified check-ins across 7 distinct active days |
| Holding period | 21-day rolling window before Stars become available |
| Cashout minimum | 1,000 Stars (Rp 10 per Star, settled in IDR via BI-FAST) |

## Stars Economy

- [Monetization And Stars](/docs/mini-apps/monetization/monetization-and-stars): Stars, the 21-day holding window and cashout in rupiah.
- [Earning Stars](/docs/mini-apps/monetization/earning-stars): how Stars reach your creator balance, and what Aksa does and does not promise about them.
- [Stars In Your App](/docs/mini-apps/monetization/stars-in-your-app): how your page asks a person for Stars, and who confirms and records it.

## Payouts

| Guide | What You Learn |
|---|---|
| [Holding Period And Payouts](/docs/mini-apps/monetization/holding-period-and-payouts) | When Stars can be cashed out, what a payout pays, and how a request is made. |
| [Bank Account And Requests](/docs/mini-apps/monetization/bank-account-and-requests) | Which banks work, what is checked, and how the account is shown and kept. |
| [Payout Statuses And Refunds](/docs/mini-apps/monetization/payout-statuses-and-refunds) | What Pending, Processing, Paid and Failed mean, and when Stars come back. |

## Preview: Requesting Stars In Your App

When Stars launch, your page requests a tip or unlock with [`stars.spend`](/docs/mini-apps/bridge/method-stars-spend)—Aksa always shows a native confirmation sheet before charging the person:

```json
// Request
{
  "jsonrpc": "2.0",
  "id": "star-1",
  "method": "stars.spend",
  "params": { "amount": 10, "reason": "Support this mini app" }
}

// Response (confirmed)
{
  "jsonrpc": "2.0",
  "id": "star-1",
  "result": { "ok": true, "amount": 10 }
}

// Response (cancelled by user)
{
  "jsonrpc": "2.0",
  "id": "star-1",
  "result": { "ok": false, "reason": "cancelled" }
}
```

```js
const res = await window.aksa.request({
  method: "stars.spend",
  params: { amount: 10, reason: "Support this mini app" },
});
if (res.ok) {
  showThankYou(res.amount);
}
```

> [!TIP] Design For Cancelled Prompts
> Always treat `{ ok: false, reason: "cancelled" }` as a normal choice—never lock core content or re-prompt immediately when someone closes the Stars sheet.

## Related Rules

Why payments and ads are not allowed is in [Payments And Ads](/docs/mini-apps/policies/payments-and-ads). For full Bridge error envelopes, see [Error Codes](/docs/mini-apps/reference/error-codes).
