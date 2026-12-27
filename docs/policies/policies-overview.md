---
title: Policies Overview
tab: policies
group: Agreements
order: 0.5
pitch: The rules for everyone who publishes a mini app, and what happens when one is broken.
---

These pages define the rules behind Aksa's automatic submission checks and human app review. Read them before you submit your first mini app so your version passes review on the first try.

> [!NOTE] Automated Checks First
> Many policy rules (network origins, banned payment/ad SDKs, age rating, and manifest scopes) are enforced automatically on submit. Review the exact error codes in [Automatic Checks](/docs/mini-apps/reference/automatic-checks).

## Policy Guide Map

| Section | Page | What It Covers |
| --- | --- | --- |
| Agreements | [Developer Policy](/docs/mini-apps/policies/developer-policy) | What every mini app must and must not do, and what Aksa checks for you. |
| Agreements | [Developer Terms](/docs/mini-apps/policies/developer-terms) | Summary of the Mini App Developer Terms you accept in your developer profile. |
| Content And Data | [Privacy And Personal Data](/docs/mini-apps/policies/privacy-and-personal-data) | What data you receive about a person, how you may use it, and your obligations. |
| Content And Data | [Age Rating And Content](/docs/mini-apps/policies/age-rating-and-content) | Why every app declares a rating, and how Aksa applies it. |
| Content And Data | [Payments And Ads](/docs/mini-apps/policies/payments-and-ads) | Why apps cannot take external payments or show ads, and how Stars work instead. |
| Enforcement | [Enforcement](/docs/mini-apps/policies/enforcement) | What Aksa can do when a rule is broken, and what users see. |

## How The Rules Are Checked

Many rules are checked automatically on submit. The errors and warnings are listed in [Automatic Checks](/docs/mini-apps/reference/automatic-checks).

> [!CHECKPOINT] Before You Submit
> Confirm your `manifest.json` declares only open scopes (`actions.checkin`, `calendar.write`), matches your app's real age rating, and contains no external ad or payment SDKs.
