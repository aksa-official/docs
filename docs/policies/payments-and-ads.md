---
title: Payments And Ads
tab: policies
group: Content And Data
order: 5
pitch: Why your app cannot take payments or show ads, and the one way it can earn.
---

Aksa keeps mini apps free of third-party payment gateways and ad networks so users never encounter surprise charges inside the host app. The only supported way to earn from a mini app is through **Creator Stars**.

> [!WARNING] Coming Soon
> Earnings and payouts are not available yet. You cannot earn or cash out Stars from a mini app today. This page describes how Stars and payouts are designed to work, and details can change before launch.

## What Is Not Allowed

A mini app may not sell anything, take payments, show ads, or link to external payment pages. Automated checks reject any bundle that contains payment or ad SDKs or their domains:

| Category | Blocked Examples |
|---|---|
| Payment gateways | Midtrans, Xendit, Stripe, PayPal |
| Ad networks | AdMob, Google AdSense / DoubleClick domains |
| External checkout | Links or redirects asking users to pay off-platform |
| Host bypasses | Scripts attempting to bypass the Bridge to reach native purchase APIs |

App stores enforce strict rules about digital payments and ads inside hosted experiences, and users need confidence that nothing inside a mini app can charge them outside Aksa's flow.

## The One Way To Earn

**Creator Stars.** People can thank you with Stars, and live mini apps used consistently in verified Actions unlock **1 Star** per user milestone (at least **10 verified check-ins across 7 distinct days**). Earned Stars go to your creator balance and can be cashed out from **1,000 Stars** (Rp 10 per Star, minus the Rp 2.500 BI-FAST transfer fee) after any applicable holding period. See [Earning Stars](/docs/mini-apps/monetization/earning-stars) and [Holding Period And Payouts](/docs/mini-apps/monetization/holding-period-and-payouts).

## What Aksa Keeps Control Of

- **The ledger:** Every movement is an immutable entry; a refund or fraud reversal is recorded as a new offsetting entry.
- **Rates and thresholds:** The holding period, minimum payout (1,000 Stars), conversion rate (Rp 10 per Star), engagement milestone (10 check-ins across 7 active days), and transfer fee (Rp 2.500).
- **Reversals:** Aksa may reverse Stars it believes came from fraud, automation, fake check-ins, self-dealing, or an error.

> [!CHECKPOINT] Before You Submit
> Confirm your bundle has no payment SDKs, ad scripts, donation links, or "upgrade outside the app" prompts.

> [!WARNING] No Workarounds
> Asking people to pay you outside Aksa — inside the app UI or via an external link — counts as taking payments and is grounds for rejection or suspension under [Enforcement](/docs/mini-apps/policies/enforcement).
