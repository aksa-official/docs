---
title: Developer Studio
tab: guides
group: Development Guides
order: 9
pitch: Monitor your agent-built apps, inspect analytics, test live links, and manage visibility.
---

These docs are published at **aksaspace.com/docs/mini-apps** (public, no account needed; `/developers` redirects here) and sourced from the public repository at **https://github.com/aksa-official/docs**.

Open **aksaspace.com/developers/apps** to work inside the simplified Developer Studio. It is your human **Monitor & Control Console** for apps your AI agent creates and updates, with three focused workspace tabs plus your **Account Menu** (**Developer Profile**, **Developer Docs**, and **Log Out**):

- **Home:** Welcome card, quick jump to your latest app, verification status, and instructions to connect your AI agent in **Aksa mobile app -> Settings -> Connect Your Agent**.
- **Applications:** A searchable grid of your apps (`#apps`). Opening an app (`#apps/<id>`) reveals five detail tabs:
  - **General Information:** Live metadata, canonical share link (`https://aksaspace.com/app/<id>`), and pseudonymous user ledger.
  - **Versions:** Timeline of Automatic Checks, Review, and Live status with failed-check links and reviewer notes.
  - **Analytics:** Opens, active people, new people, check-ins and check-in rate for 7, 30 or 90 days, with the change against the previous period; retention, peak hours, platform and version. Days are Indonesia time (WIB). Definitions and privacy rules: `ANALYTICS_SPEC.md`.
  - **Test On Device:** Scannable QR code and link to open your live app inside Aksa mobile. To inspect readiness or serving issues before or after launch, ask your agent to call MCP `check_mini_app_live({ appId })`.
  - **Settings:** Edit listing metadata and logo without resubmitting code, toggle **Show In Public Catalog** (`/apps`), **Withdraw From Review**, **Unpublish App** / **Publish Live**, or **Remove App**.
- **Earnings:** Coming Soon. Earnings and payouts are not available yet, so the tab shows a notice only. When we open earnings, it will show creator Stars, the 21-day holding period, available Stars, BI-FAST bank account settings, payout history, and **Request Payout**.

The same dashboard data comes from `GET /api/mini-apps/developer/dashboard`:

- per app: opens and check-ins per day for the last 30 days (the Analytics tab reads `GET /api/mini-apps/developer/analytics?appId=<id>&from=YYYYMMDD&to=YYYYMMDD`, aggregate counts only)
- per version: its status, the reviewer's note and the automatic check results
- users, as pseudonymous ids, with an email only for users who consented

### Verification & Publisher Tiers

Every developer starts on the **Basic** tier (supports `actions.checkin` and `calendar.write`). To unlock sensitive scopes (`profile.basic`, `profile.email`, `location.foreground`, `health.read`, `contacts.pick`, `photos.pick`, `notifications`):

1. Verify your Aksa account email.
2. Open **Account Menu -> Developer Profile** in Developer Studio (or click **Request Verification** on the Studio Home checklist), fill in your **Publisher / Developer Name** and **Support / Contact Email**, save, and accept the current Developer Terms.
3. Click **Request Verification**. Your tier badge updates to **Verification Pending** until an Aksa reviewer completes the manual identity/company check outside Aksa (no ID document files are stored on Aksa).
4. Once approved, your profile moves to **Verified Publisher**. If rejected, your Developer Profile modal displays the reviewer's note so you can update your details and click **Re-request Verification**.

> **Coming Soon:** earnings and payouts are not available yet. The Earnings tab shows a notice only, with no amounts, bank form or payout button. What follows describes how we plan for earnings to work, and that plan can change.

The **Earnings** tab will show your creator Stars, how many are still in the 21-day holding period, how many are available, your bank account, your payout history, and a **Request Payout** button. The same data comes from `GET /api/mini-apps/stars/payout/eligibility` and `GET /api/mini-apps/stars/payout/history`.

- **Bank account.** Add or change it in the tab (`PUT /api/mini-apps/stars/payout/profile`). It is checked (supported bank, 6 to 20 digits, holder name), shown masked to the last four digits, and never filled in for you. The name must match the account exactly.
- **Holding period.** A request can use only the available Stars. Stars still in the holding period cannot be requested, even through the API.
- **Status.** A request is Pending, then Processing, then Paid. A failed request shows the reason and returns the Stars.
