---
title: User Identity And Email
tab: reference
group: Runtime
order: 22
pitch: How user ids stay pseudonymous and when an email is shared with you.
---

- `context.get().userId` is a **per-app pseudonymous id**, computed as HMAC(appId + Aksa uid) with Aksa's secret. It
  is stable for your app and means nothing in any other app.
- Email is available only via `profile.getEmail`, which needs the `profile.email` scope and a **verified** developer (the scope is not open yet; opening soon):
  - The consent screen names your app. It does not name the developer yet; that is planned before the scope opens.
  - The user can revoke it at any time.
  - Every grant and revoke is logged.
  - Your dashboard shows emails only for users who have consented.
  - Revoking (Settings > Connected Apps > Remove) deletes the consent record at once; the email leaves your dashboard.

### Personal data (UU PDP, Law No. 27 of 2022)

An email, and anything your app stores about a person, is personal data under Indonesia's Personal Data Protection
law. When you receive it you are responsible for it as a data controller for your own use:

- Use it only for the purpose shown in your listing; ask for nothing you do not need.
- Keep it secure, do not sell or share it, and delete it when the user asks or revokes consent.
- Tell Aksa right away about any leak. Under UU PDP the people affected (and the authority) must be told in writing
  within 3 x 24 hours.
- Health, location and profile scopes are sensitive and are only granted to verified developers.

See [Developer Terms](/docs/mini-apps/policies/developer-terms).
