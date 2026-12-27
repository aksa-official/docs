---
title: Payout Statuses And Refunds
tab: monetization
group: Payouts
order: 22
pitch: What Pending, Processing, Paid and Failed mean, and when Stars come back.
---

Every payout request moves through a small, predictable set of states visible under **Payout History** in the **Earnings** tab.

> [!WARNING] Coming Soon
> Earnings and payouts are not available yet. You cannot earn or cash out Stars from a mini app today. This page describes how payout statuses and refunds are designed to work, and details can change before launch.

## Payout States

| Status | What it means | Final? |
|---|---|---|
| `Pending` | Your request was accepted and the Stars were debited from your available balance. It is waiting for the team to pick it up. | No |
| `Processing` | The Aksa team has started processing the BI-FAST transfer. | No |
| `Paid` | The transfer was sent and the bank transfer reference was recorded. | Yes |
| `Failed` | The transfer could not be completed. The reason is shown and the Stars are returned to your creator balance. | Yes |

## How A Failure Is Refunded

A refund is recorded as a new immutable ledger entry that exactly offsets the original debit, keeping the ledger balanced without mutating history. Each request can only be refunded once — retrying or double-clicking never returns Stars twice.

If your account is undergoing deletion when a failure occurs, the refund waits until the deletion state is resolved.

## Who Sends The Transfer

Aksa initiates each BI-FAST transfer through its licensed payment partner or bank, then records the reference number on the payout entry. Because transfers are reviewed and dispatched rather than instant, every request begins in `Pending`.

> [!NOTE] Troubleshooting A Failed Payout
> Verify your bank account name and number under **Earnings** first. If a transfer failed due to a name mismatch, update your bank details under [Bank Account And Requests](/docs/mini-apps/monetization/bank-account-and-requests) and submit a new request.

See also [Holding Period And Payouts](/docs/mini-apps/monetization/holding-period-and-payouts) and [Earning Stars](/docs/mini-apps/monetization/earning-stars).
