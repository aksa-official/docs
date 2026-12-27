---
title: Privacy And Personal Data
tab: policies
group: Content And Data
order: 3
pitch: What you receive about a person, what you may do with it, and what you owe them.
---

Aksa mini apps are designed around data minimization. By default, your app receives no name, email, or phone number—only a per-app pseudonymous identifier scoped strictly to your app.

## What Your App Receives

| Data | Scope required | Status |
|---|---|---|
| Per-app pseudonymous `userId` | None (open via [context.get](/docs/mini-apps/bridge/method-context-get)) | Available |
| Display name, username, photo | `profile.basic` | Not open yet |
| Account email address | `profile.email` (verified developer) | Not open yet |

The pseudonymous `userId` is stable for your app, means nothing in any other app, and is not the user's Aksa account ID. Do not attempt to link it across apps or re-identify anyone.

## Email, Only With Consent

Email is available only through [profile.getEmail](/docs/mini-apps/bridge/method-profile-getemail), which requires the `profile.email` scope and a **verified** developer account. That scope is not open yet while sensitive permissions roll out step by step.

- The consent screen names your app.
- Users can revoke consent at any time; revoking deletes the consent record immediately and removes the email from your dashboard.
- Every grant and revocation is logged.
- Your dashboard displays an email only for users who actively consented.

> [!NOTE] Data Controller Responsibility
> Any email or personal data your mini app collects or stores is governed by Indonesia's Personal Data Protection Law (UU PDP, Law No. 27 of 2022). You act as an independent data controller for your own use of that data.

## Your Duties

| Requirement | Expectation |
|---|---|
| Purpose limitation | Use data only for the purpose stated in your listing and request nothing unnecessary. |
| Security & no resale | Keep data secure. Never sell, rent, share, or use it for advertising. |
| Deletion & requests | Delete data upon revocation or user request, and respond to data requests within 30 days. |
| Privacy notice | Provide a privacy notice reachable directly from your mini app. |
| Breach reporting | Report any leak to Aksa immediately. Affected people and authorities must be notified in writing within `3 × 24` hours. |

## What Aksa Does

Mini apps run on a separate origin, receive no Aksa cookies, and have isolated per-app storage. Aksa does not store copies of identity documents collected during developer verification. When an account is deleted, payout bank details are deleted with it, except where a copy must remain attached to a payout record for financial compliance.

## Related

- [Developer Policy](/docs/mini-apps/policies/developer-policy)
- [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes)
- [profile.getEmail](/docs/mini-apps/bridge/method-profile-getemail)
