---
title: Payout Statuses And Refunds
tab: monetization
group: Payouts
order: 22
pitch: What Pending, Processing, Paid and Failed mean, and when Stars come back.
---

Every payout request moves through four predictable states visible under **Payout History** in the **Earnings** tab. This page explains what each state means, how failed transfers return Stars to your balance, and what to check if a payout does not go through.

> [!WARNING] Coming Soon
> Earnings and payouts are not available yet. You cannot earn or cash out Stars from a mini app today. This page describes how payout statuses and refunds are designed to work, and details can change before launch.

## Payout States

| Status | What it means | Final? | Next step |
|---|---|---|---|
| `Pending` | Your request was accepted and the Stars were debited from your available balance. It is waiting for the team to pick it up. | No | Wait for review |
| `Processing` | The Aksa team has started processing the BI-FAST transfer. | No | Wait for bank confirmation |
| `Paid` | The transfer was sent and the bank transfer reference was recorded. | Yes | Reconcile with your bank statement |
| `Failed` | The transfer could not be completed. The reason is shown and the Stars are returned to your creator balance. | Yes | Fix bank details and resubmit |

## Example Payout Record

```json
{
  "payoutId": "po_9f2a4c1e",
  "status": "Failed",
  "amountStars": 5000,
  "amountIdr": 50000,
  "bankCode": "BCA",
  "accountLast4": "4821",
  "failureReason": "bank_account_name_mismatch",
  "refundLedgerEntryId": "le_7b3d10a2",
  "updatedAt": "2026-12-28T01:15:00Z"
}
```

### Common Failure Reasons

| `failureReason` | Meaning | How To Fix |
|---|---|---|
| `bank_account_name_mismatch` | The account holder name does not match the bank's records. | Update the name exactly as printed on your bank statement. |
| `invalid_account_number` | The account number was rejected by the receiving bank. | Remove spaces or typos and verify the bank code. |
| `account_closed` | The destination bank account is closed or inactive. | Add a different active Indonesian bank account. |
| `transfer_limit_exceeded` | The receiving bank rejected the transfer due to an account limit. | Retry with a smaller payout or another account. |

## How A Failure Is Refunded

A refund is recorded as a new immutable ledger entry that exactly offsets the original debit, keeping the ledger balanced without mutating history. Each request can only be refunded once — retrying or double-clicking never returns Stars twice.

If your account is undergoing deletion when a failure occurs, the refund waits until the deletion state is resolved.

> [!TIP] Ledger Reconciliation
> Match `refundLedgerEntryId` against your **Earnings** history rather than expecting the original `Pending` entry to disappear. Both entries remain visible for audit clarity.

## Who Sends The Transfer

Aksa initiates each BI-FAST transfer through its licensed payment partner or bank, then records the reference number on the payout entry. Because transfers are reviewed and dispatched rather than instant, every request begins in `Pending`.

> [!CHECKPOINT] Before Resubmitting A Failed Payout
> Confirm that your bank account holder name matches your bank's records exactly, check that your account number has no extra spaces or typos, and update your details under [Bank Account And Requests](/docs/mini-apps/monetization/bank-account-and-requests) before creating a new request.

See also [Holding Period And Payouts](/docs/mini-apps/monetization/holding-period-and-payouts), [Earning Stars](/docs/mini-apps/monetization/earning-stars), and [Stars In Your App](/docs/mini-apps/monetization/stars-in-your-app).
