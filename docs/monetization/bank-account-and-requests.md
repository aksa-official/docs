---
title: Bank Account And Requests
tab: monetization
group: Payouts
order: 21
pitch: Which banks work, what is checked, and how the account is shown and kept.
---

> [!WARNING] Coming Soon
> Earnings and payouts are not available yet. You cannot earn or cash out Stars from a mini app today. This page describes how we plan for them to work, and that plan can change.

Payouts go to an Indonesian bank account in your own name, by BI-FAST.

## Supported Banks

BCA, Bank Mandiri, BRI and BNI.

## What You Enter

| Field | Rule |
|---|---|
| Bank | One of the four above. |
| Account number | 6 to 20 digits. Spaces and dashes are removed. |
| Account holder name | 2 to 60 letters, as it appears on the bank account. |

The name must match the account exactly. A payout to a different name is refused.

## How It Is Handled

- It is saved by the server, which checks it again. Nothing in your browser writes it directly.
- It is shown masked, with only the last four digits, and the form is never filled in for you.
- You can change it at any time. A change shortly before a request is flagged for the reviewer.
- Aksa does not verify the account with the bank. We check by hand who the account belongs to before we send a transfer.
- The bank details are stored on your account and removed when you delete it. The copy attached to a payout request is a financial record and stays with that record.

> [!NOTE] Your Account Is Locked While You Delete It
> While an account deletion is pending, Aksa does not accept a new payout request or a bank account change on that account.

See [Privacy And Personal Data](/docs/mini-apps/policies/privacy-and-personal-data) for how personal data is treated.
