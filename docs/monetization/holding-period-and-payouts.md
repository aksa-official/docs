---
title: Holding Period And Payouts
tab: monetization
group: Payouts
order: 20
pitch: When Stars can be cashed out, what a payout pays, and how a request is made.
---

When payouts open, you will be able to cash out available Stars from your creator balance as Indonesian rupiah in the **Earnings** tab of the [Developer Studio](/developers/apps).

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

## Why Stars Are Held

The 21-day rolling holding period protects both you and Aksa against app store refunds and chargebacks on the underlying purchases. A payout request can only withdraw **available** Stars; Stars still in the holding period cannot be requested, even through the API.

## Requesting A Payout

1. Add a verified Indonesian bank account. See [Bank Account And Requests](/docs/mini-apps/monetization/bank-account-and-requests).
2. Open the **Earnings** tab in [Developer Studio](/developers/apps) to review your total, held, and available Stars.
3. Click **Request Payout** and confirm (once payouts open). The request withdraws all available Stars.

Stars leave your balance when the request is accepted. If a transfer fails, they are returned to your balance. See [Payout Statuses And Refunds](/docs/mini-apps/monetization/payout-statuses-and-refunds).

> [!NOTE] Minimum Threshold
> Requests below 1,000 available Stars are blocked. Keep earning until your available (post-hold) balance crosses 1,000 Stars.

## Related

- [Earning Stars](/docs/mini-apps/monetization/earning-stars)
- [Bank Account And Requests](/docs/mini-apps/monetization/bank-account-and-requests)
- [Payout Statuses And Refunds](/docs/mini-apps/monetization/payout-statuses-and-refunds)
