---
title: Policies Overview
tab: policies
group: Agreements
order: 0.5
pitch: The rules for everyone who publishes a mini app, and what happens when one is broken.
---

These pages explain the rules for publishing a mini app on Aksa in plain language—what your app can access, how you protect people's data, and what happens if a rule is broken. Read them before you submit your first version so both automated checks and human reviewers approve it on the first try.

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

Every submission runs through automated policy checks before reaching human review. For example, if a `manifest.json` declares a scope that is not open yet, the server returns HTTP `422`:

```json
{
  "ok": false,
  "code": "scope_not_open",
  "checks": {
    "errors": [
      "Scope \"location.foreground\" is not open yet. We are opening sensitive permissions step by step. For now apps can use check-in and calendar."
    ]
  }
}
```

| Enforcement Layer | When It Runs | What Happens |
| --- | --- | --- |
| Automated checks | On save and submit (`check_mini_app`) | Errors block submission immediately; warnings are flagged for review. |
| Human review | Before a new version or new scope goes live | Reviewers verify age rating, content, and user experience. |
| Post-publish enforcement | After launch, if a rule is broken | Warning, pause, removal, or developer restriction per [Enforcement](/docs/mini-apps/policies/enforcement). |

> [!CHECKPOINT] Before You Submit
> Confirm your `manifest.json` declares only open scopes (`actions.checkin`, `calendar.write`), matches your app's real age rating, and contains no external ad or payment SDKs.

See also [Automatic Checks](/docs/mini-apps/reference/automatic-checks), [Error Codes](/docs/mini-apps/reference/error-codes), and [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes).
