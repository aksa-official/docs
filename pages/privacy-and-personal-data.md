---
title: Privacy And Personal Data
tab: policies
group: Content And Data
order: 3
pitch: What you receive about a person, what you may do with it, and what you owe them.
---

## What Your App Gets By Default

A per-app **pseudonymous id**. It is stable for your app and means nothing in any other app, and it is not the person's Aksa id. Do not try to link it across apps or re-identify anyone.

## Email, Only With Consent

Email is available only through `profile.getEmail`, which needs the `profile.email` scope and a **verified** developer. That scope is not open yet: we are opening sensitive permissions step by step. for now apps can use check-in and calendar.

- The consent screen names your app. It does not name you as the developer yet; that is planned before the scope opens.
- The person can revoke at any time. Revoking removes the consent record at once, and the email leaves your dashboard.
- Every grant and revoke is logged.
- Your dashboard shows an email only for people who consented.

## Your Duties

An email, and anything your app stores about a person, is personal data under Indonesia's Personal Data Protection law (UU PDP, Law No. 27 of 2022). You are responsible for it as a data controller for your own use.

- Use it only for the purpose in your listing and ask for nothing you do not need.
- Keep it secure. Do not sell it, rent it, share it or use it for advertising.
- Delete it when the person asks or revokes consent, and answer data requests within 30 days.
- Have a privacy notice that people can reach from your app.
- Tell Aksa right away about any leak. The people affected and the authority must be told in writing within 3 x 24 hours.

Health, location and profile scopes are sensitive. They are not open yet for developer apps, and when they open they will be granted only to verified developers.

## What Aksa Does

Mini apps run on a separate origin, get no Aksa cookies, and have their own storage. Aksa does not store copies of identity documents from verification. When an account is deleted, its bank details for payouts are deleted with it, except the copy kept with a payout record as a financial record.

> [!NOTE] Controller Roles Are Being Settled
> The Developer Terms draft still has an open item about the controller and processor roles when email is shared. Treat yourself as responsible for the data you receive until that is settled.
