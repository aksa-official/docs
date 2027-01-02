---
title: Monetization And Stars
tab: monetization
group: Stars Economy
order: 1
pitch: Stars, the 21-day holding window and cashout in rupiah.
---

Aksa empowers mini-app developers and creators to monetize directly via **Aksa Stars**, benchmarked against Telegram Stars with full Bank Indonesia (PBI PJP) compliance:

1. **Separation of Balances & Consistent Usage Milestones:**
   - **Purchase Balance:** End users acquire Stars via in-app purchases (App Store / Google Play). Stars spent inside your mini-app or sent as gifts leave their purchase balance and enter your **Creator Balance**.
   - **Creator Balance:** This is the developer's redeemable earnings balance. In addition to user gifts, live mini apps used constantly in verified Actions earn **1 Star** each time a user completes at least **10 verified check-ins across 7 distinct active days**.

2. **21-Day Rolling Holding Window (Escrow):**
   - Gifted creator Stars are subject to a rolling **21-day holding period** before moving to `availableStars`.
   - This holding period protects developers and the platform against mobile app store refund and chargeback liabilities.

3. **Creator Cashout & Settlement (Bank Indonesia / BI-FAST):**
   - **Minimum Threshold:** 1,000 Stars (equivalent to Rp 10.000 gross / Rp 7.500 net at the low-cost base payout rate of Rp 10/Star).
   - **Zero Crypto:** In compliance with Indonesian payment system regulations, disbursement is settled exclusively in **Indonesian Rupiah (IDR)**.
   - **Supported Banks:** Transfer to an Indonesian bank account in your own name (BCA, Bank Mandiri, BRI or BNI) by BI-FAST, with a flat Rp 2.500 network disbursement fee. Aksa does not check the account with the bank: the Aksa team checks by hand who the account belongs to before sending.
   - Payout requests are executed atomically (`POST /api/mini-apps/stars/payout/request`) and can be made from the **Earnings** tab of the Developer Studio. The Stars leave your balance when the request is accepted. If the Aksa team cannot send the transfer, the request fails with a reason and the Stars come back. Requests are closed until Aksa switches payouts on.

4. **Immutable Double-Entry Ledger:**
   - Every transaction is recorded on the `starsLedger` with strict conservation invariants (`purchase + creator + fees = reserve`).
   - If an app store refund occurs within the holding window, an exact audit reversal entry (`reason: "reversal"`) is appended; ledger entries are never mutated.
