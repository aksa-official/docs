---
title: Holding Period And Payouts
tab: monetization
group: Payouts
order: 20
pitch: When Stars can be cashed out, what a payout pays, and how a request is made.
---

Think of your creator balance in two buckets: **held** (recently gifted Stars waiting out a 21-day safety window) and **available** (cleared Stars ready to withdraw as Indonesian rupiah). When payouts open, you will request payouts directly from the **Earnings** tab of the [Developer Studio](/developers/apps).

> [!WARNING] Coming Soon
> Earnings and payouts are not available yet. The Earnings tab in Developer Studio displays **Coming Soon** and has no payout button. This page will be updated when payouts open.

## Payout Rules

| Rule | Value |
|---|---|
| Holding period | 21 days, rolling. Gifted Stars are held for 21 days before becoming available. |
| Minimum payout | 1,000 Stars. |
| Conversion rate | Rp 10 per Star. |
| Transfer fee | Flat Rp 2.500 per payout. |
| Currency | Indonesian rupiah (IDR) only. No crypto payouts. |

### Worked Example

| Amount | Calculation | Result |
|---|---|---|
| Gross value (1,000 Stars) | `1,000 × Rp 10` | Rp 10.000 |
| Transfer fee | Flat fee | -Rp 2.500 |
| Net payout | `Rp 10.000 - Rp 2.500` | **Rp 7.500** |

### Example Creator Balance Snapshot

```json
{
  "totalStars": 1850,
  "heldStars": 600,
  "availableStars": 1250,
  "minimumPayoutStars": 1000,
  "eligibleForPayout": true
}
```

## Why Stars Are Held

The 21-day rolling holding period protects both you and Aksa against app store refunds and chargebacks on the underlying purchases. A payout request can only withdraw **available** Stars; Stars still in the holding period cannot be requested, even through the API.

## Requesting A Payout

1. Add a verified Indonesian bank account. See [Bank Account And Requests](/docs/mini-apps/monetization/bank-account-and-requests).
2. Open the **Earnings** tab in [Developer Studio](/developers/apps) to review your total, held, and available Stars.
3. Click **Request Payout** and confirm (once payouts open). The request withdraws all available Stars.

Stars leave your balance when the request is accepted. If a transfer fails, they are returned to your balance. See [Payout Statuses And Refunds](/docs/mini-apps/monetization/payout-statuses-and-refunds).

> [!NOTE] Minimum Threshold
> Requests below 1,000 available Stars are blocked. Keep earning until your available (post-hold) balance crosses 1,000 Stars.

> [!CHECKPOINT] Before You Request
> Verify that your **available** (not just total) balance is at least 1,000 Stars and that your bank account holder name matches your bank records exactly.

## Related

- [Earning Stars](/docs/mini-apps/monetization/earning-stars) — How Stars enter your creator balance.
- [Bank Account And Requests](/docs/mini-apps/monetization/bank-account-and-requests) — Supported banks and verification rules.
- [Payout Statuses And Refunds](/docs/mini-apps/monetization/payout-statuses-and-refunds) — Lifecycle from `Pending` to `Paid` or `Failed`.
