---
title: Bank Account And Requests
tab: monetization
group: Payouts
order: 21
pitch: Which banks work, what is checked, and how the account is shown and kept.
---

Creator Star payouts are sent by **BI-FAST** to an Indonesian bank account held in your own legal name. You only need to enter your bank details once—after saving, Aksa masks the number and verifies the account holder name before every transfer.

> [!WARNING] Coming Soon
> Earnings and payouts are not available yet. You cannot earn or cash out Stars from a mini app today. This page describes how bank account verification and payout requests are designed to work, and details can change before launch.

## Supported Banks

Aksa supports the four major Indonesian banks via BI-FAST:

| Bank | Code / Notes |
|---|---|
| BCA | Supported |
| Bank Mandiri | Supported |
| BRI | Supported |
| BNI | Supported |

## Required Fields

| Field | Rule |
|---|---|
| Bank | Must be one of BCA, Bank Mandiri, BRI, or BNI. |
| Account number | 6 to 20 digits. Spaces and dashes are stripped automatically. |
| Account holder name | 2 to 60 letters, matching the name registered on the bank account. |

The account holder name must match the bank record exactly. A payout request sent to a mismatched name is rejected and returned to your balance.

### Example Masked Bank Account Response

```json
{
  "bank": "BCA",
  "accountNumberMasked": "••••••4821",
  "accountHolderName": "Budi Santoso",
  "reviewRequired": false
}
```

## How Bank Details Are Protected

- **Server-side validation:** Your bank details are saved and re-validated by the server. The browser never writes them directly.
- **Masked display:** Only the last four digits are displayed after saving, and the input form is never pre-filled.
- **Change review:** You may update your bank account at any time. Changes made shortly before a payout request are flagged for manual review.
- **Manual name check:** Aksa verifies the account holder before initiating each transfer.
- **Retention:** Bank details on your profile are removed when you delete your account. The snapshot attached to a completed or pending payout request is a financial record and remains with that record.

> [!CHECKPOINT] Before Requesting A Payout
> Double-check that your account holder name matches your bank book or mobile banking app exactly to avoid a `Failed` transfer.

> [!NOTE] Your Account Is Locked While You Delete It
> While an account deletion is pending, Aksa does not accept new payout requests or bank account changes on that account.

## Related

- [Holding Period And Payouts](/docs/mini-apps/monetization/holding-period-and-payouts) — Holding rules and net payout calculation.
- [Payout Statuses And Refunds](/docs/mini-apps/monetization/payout-statuses-and-refunds) — What happens after you submit a request.
- [Privacy And Personal Data](/docs/mini-apps/policies/privacy-and-personal-data) — How personal data is handled.
