---
title: Monetization And Stars
tab: monetization
group: Stars Economy
order: 1
pitch: How Stars move between people and creators, the 21-day holding window, and rupiah payouts.
---

**Aksa Stars are the tip jar for mini apps.** People buy Stars with real money in the Aksa app, then spend them inside your app or send them to you as a thank-you. Every earned Star lands in your creator balance and, when payouts open, leaves as Indonesian rupiah through BI-FAST — benchmarked against Telegram Stars and fully compliant with Bank Indonesia's payment-system rules (PBI PJP). No crypto, no offshore accounts, no surprises.

## Two Balances

| Balance | Whose it is | What it can do |
| --- | --- | --- |
| **Purchase balance** | A person who bought Stars | Spends Stars on gifts and inside apps. Closed loop: it cannot be cashed out or transferred to another person. |
| **Creator balance** | You, the developer | Receives gifts and milestone Stars. Cashable to your own Indonesian bank account from 1,000 available Stars, once payouts open. |

When a person spends a Star inside your app or gifts one to you, it leaves their purchase balance and enters your creator balance — the two sides of one movement, recorded once on the ledger.

## How Creator Stars Arrive

Creator Stars reach your balance two ways:

1. **Gifts and spending.** A person sends Stars to you or spends Stars inside your mini app.
2. **Consistent-use milestones.** A live mini app used constantly in verified Actions earns **1 Star** each time a user completes at least **10 verified check-ins across 7 distinct active days**. The milestone rewards retention, not install spikes — a small daily-habit app out-earns a viral one-off.

### Example Ledger Entry (Gift)

Every movement is one immutable entry on the `starsLedger`. The shape below is for orientation; the Earnings tab and API expose the authoritative records when payouts open.

```json
{
  "entryId": "le_5c1f0b9a",
  "reason": "gift",
  "stars": 25,
  "appId": "water-intake",
  "direction": "purchase_to_creator",
  "createdAt": "2026-12-30T09:12:00Z"
}
```

> [!WARNING] Coming Soon
> Earnings and payouts are not available yet. You cannot earn or cash out Stars from a mini app today. This page describes the model as designed; details can change before launch. The status lives on [Monetization Overview](/docs/mini-apps/monetization/monetization-overview).

## The 21-Day Holding Window

Gifted creator Stars sit in a rolling **21-day holding period** before they move from `heldStars` to `availableStars`. The window is escrow against mobile app-store refunds and chargebacks: if a person's purchase is reversed, the Stars you received from it can be clawed back without ever leaving your account in the first place.

| Day | What your balance looks like |
| --- | --- |
| Day 0 | A 25-Star gift arrives. `totalStars: 25`, `heldStars: 25`, `availableStars: 0`. |
| Day 1–20 | The gift ages out of the window. Nothing for you to do. |
| Day 21 | The gift clears into `availableStars` and counts toward the payout minimum. |

A refund inside the window appends an exact audit reversal entry (`reason: "reversal"`); the original entry is never mutated. See [Holding Period And Payouts](/docs/mini-apps/monetization/holding-period-and-payouts).

## Cashing Out

| Rule | Value |
| --- | --- |
| Minimum payout | 1,000 Stars |
| Conversion rate | Rp 10 per Star (Rp 10.000 gross at the minimum) |
| Transfer fee | Flat Rp 2.500 BI-FAST disbursement fee |
| Net at minimum | **Rp 7.500** |
| Currency | Indonesian rupiah (IDR) only — no crypto, in line with Indonesian payment-system regulation |
| Banks | BCA, Bank Mandiri, BRI, or BNI, in an account in your own name |

Payout requests run from the **Earnings** tab of [Developer Studio](/developers/apps) through `POST /api/mini-apps/stars/payout/request`. The request is atomic: the Stars leave your balance the moment the request is accepted, and if the Aksa team cannot complete the transfer the request fails with a reason and the Stars come back. Aksa checks by hand who each account belongs to before sending — the bank is not consulted. Requests stay closed until Aksa switches payouts on.

> [!NOTE] Payout Rates Are Not A Salary
> The holding window, minimum, rate, and fee are platform rules that can change before and after launch. Do not build a business plan on a fixed Rp 10 per Star. See [Earning Stars](/docs/mini-apps/monetization/earning-stars).

## The Ledger Underneath

Every Star movement is recorded on the `starsLedger` with strict conservation invariants:

```text
purchase balance + creator balance + fees = reserve
```

- **Immutable:** entries are never edited or deleted. A refund or fraud reversal is a new offsetting entry (`reason: "reversal"`).
- **Auditable:** the full history is what makes the 21-day window and manual account checks enforceable without trusting anyone's word.
- **Reversible by policy:** Aksa may reverse Stars determined to come from fraud, automation, self-dealing, or technical errors.

> [!CHECKPOINT] Readiness Recap
> - Your app earns only through Stars — no payment SDKs, ad networks, or off-platform payment asks.
> - Gifted Stars wait 21 days before they count toward the 1,000-Star payout minimum.
> - Your bank account is in your own legal name at BCA, Bank Mandiri, BRI, or BNI.
> - Payouts open later; the Earnings tab shows **Coming Soon** until then.

## Related

- [Earning Stars](/docs/mini-apps/monetization/earning-stars) — The milestone and what Aksa does and does not promise.
- [Stars In Your App](/docs/mini-apps/monetization/stars-in-your-app) — Calling `stars.spend` from your mini app.
- [Holding Period And Payouts](/docs/mini-apps/monetization/holding-period-and-payouts) — Held vs. available Stars and the payout math.
- [Bank Account And Requests](/docs/mini-apps/monetization/bank-account-and-requests) — Which banks work and how the account is checked.
- [Payout Statuses And Refunds](/docs/mini-apps/monetization/payout-statuses-and-refunds) — Pending, Processing, Paid, and Failed.
- [Payments And Ads](/docs/mini-apps/policies/payments-and-ads) — The policy that keeps Stars the only path.
