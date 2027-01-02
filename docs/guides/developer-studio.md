---
title: Developer Studio
tab: guides
group: Development Guides
order: 9
pitch: Your monitor-and-control console for agent-built apps — versions, analytics, device testing, and settings.
---

**Developer Studio is the cockpit you use while your AI agent does the building.** Your agent writes the code and runs the MCP tools; the Studio is where you watch what it did, read reviewer notes, check analytics, test on your phone, and flip the switches only a human should flip. Open **aksaspace.com/developers/apps** and sign in — no command line anywhere.

These docs are published at **aksaspace.com/docs/mini-apps** (public, no account needed; `/developers` redirects here) and sourced from the public repository at **https://github.com/aksa-official/docs**.

## The Workspace At A Glance

The Studio has three workspace tabs plus an **Account Menu** (**Developer Profile**, **Developer Docs**, and **Log Out**):

| Tab | What it shows | You go here to… |
| --- | --- | --- |
| **Home** | Welcome card, quick jump to your latest app, verification status, and instructions to connect your AI agent | Connect an agent in **Aksa mobile app -> Settings -> Connect Your Agent**, or request verification |
| **Applications** | A searchable grid of your apps (`#apps`); opening one (`#apps/<id>`) reveals five detail tabs | Inspect versions, read analytics, test on device, and edit settings |
| **Earnings** | A **Coming Soon** notice today | Nothing yet — see [Earnings](#earnings-coming-soon) |

## Inside An App: The Five Detail Tabs

| Detail tab | What it shows | Typical action |
| --- | --- | --- |
| **General Information** | Live metadata, the canonical share link `https://aksaspace.com/app/<id>`, and your pseudonymous user ledger | Copy the share link; check who consented to email |
| **Versions** | A timeline of **Automatic Checks**, **Review**, and **Live** status, with failed-check links and reviewer notes | Read why a version was rejected, then fix and resubmit |
| **Analytics** | Opens, active people, new people, check-ins and check-in rate over 7, 30, or 90 days with the change against the previous period; retention, peak hours, platform, and version | Compare the last 7 days with the previous 7 to see if a change helped |
| **Test On Device** | A scannable QR code and link that opens your live app inside Aksa mobile | Scan with your phone and test touch ergonomics and both themes |
| **Settings** | Listing metadata and logo editing without resubmitting code, plus **Show In Public Catalog**, **Withdraw From Review**, **Unpublish App** / **Publish Live**, and **Remove App** | Toggle catalog visibility; withdraw a submission you regret |

Analytics days are Indonesia time (WIB). Definitions and privacy rules live in `ANALYTICS_SPEC.md`.

> [!TIP] Withdraw Before The Reviewer Wastes A Read
> Spotted a typo or a broken screen while your version is `in_review`? Use **Settings -> Withdraw From Review**: the submission returns to `draft`, your live version stays untouched, and no reviewer time is spent on a version you already know is wrong.

## The Same Data Over The API

The dashboard reads one endpoint, so everything you can see in the UI is available to your scripts and agents. The shape below is simplified for orientation.

`GET /api/mini-apps/developer/dashboard` returns:

- **per app:** opens and check-ins per day for the last 30 days,
- **per version:** its status, the reviewer's note, and the automatic check results,
- **users:** as pseudonymous ids, with an email only for users who consented.

```json
{
  "apps": [
    {
      "appId": "water-intake",
      "name": "Water Intake",
      "versions": [
        {
          "version": "1.2.0",
          "status": "live",
          "reviewerNote": "",
          "checks": { "errors": [], "warnings": [] }
        },
        {
          "version": "1.1.0",
          "status": "rejected",
          "reviewerNote": "Description does not match app behaviour.",
          "checks": { "errors": [], "warnings": [] }
        }
      ],
      "users": [
        { "userId": "a1f8c2", "email": "amina@example.com" },
        { "userId": "b92e41", "email": null }
      ]
    }
  ]
}
```

The **Analytics** tab reads a date-windowed query, aggregate counts only:

```text
GET /api/mini-apps/developer/analytics?appId=water-intake&from=20261227&to=20270102
```

## Verification & Publisher Tiers

Every developer starts on the **Basic** tier, which supports the two scopes open today: `actions.checkin` and `calendar.write`. Sensitive scopes (`profile.basic`, `profile.email`, `location.foreground`, `health.read`, `contacts.pick`, `photos.pick`, `notifications`) unlock only for verified publishers.

| Tier | Badge | What it means |
| --- | --- | --- |
| Basic | — | Default. Basic apps can submit right away. |
| In progress | **Verification Pending** | Your request is queued for the manual identity/company check. |
| Verified | **Verified Publisher** | Eligible for sensitive scopes when they open. |

| Step | Where | What happens |
| --- | --- | --- |
| 1 | Aksa account | Verify your account email. |
| 2 | **Account Menu -> Developer Profile** (or **Request Verification** on the Home checklist) | Fill in your **Publisher / Developer Name** and **Support / Contact Email**, save, and accept the current Developer Terms. |
| 3 | Same modal | Click **Request Verification**. The badge shows **Verification Pending** while an Aksa reviewer completes the manual check outside Aksa (no ID document files are stored on Aksa). |
| 4 | Same modal | On approval you become **Verified Publisher**. If rejected, the modal shows the reviewer's note so you can update your details and click **Re-request Verification**. |

## Earnings (Coming Soon)

The Earnings tab shows a notice only — no amounts, bank form, or payout button. When earnings open, it will show your creator Stars, how many are still in the 21-day holding period, how many are available, your bank account, payout history, and a **Request Payout** button, backed by `GET /api/mini-apps/stars/payout/eligibility` and `GET /api/mini-apps/stars/payout/history`.

- **Bank account.** Add or change it in the tab (`PUT /api/mini-apps/stars/payout/profile`). It is checked (supported bank, 6 to 20 digits, holder name), shown masked to the last four digits, and never filled in for you. The name must match the account exactly.
- **Holding period.** A request can use only available Stars. Stars still in the holding period cannot be requested, even through the API.
- **Status.** A request is Pending, then Processing, then Paid. A failed request shows the reason and returns the Stars.

> [!NOTE] What "Coming Soon" Guarantees
> Until payouts open, nothing can charge anyone and nothing can pay out — the tab is deliberately inert. The plan described above is how it will work; details can change. See [Monetization And Stars](/docs/mini-apps/monetization/monetization-and-stars).

> [!CHECKPOINT] A Healthy Studio, Weekly
> - Every app's **Versions** timeline ends in **Live**, or the newest rejected version has a fix planned.
> - **Analytics** is checked against the previous period, not just the absolute numbers.
> - **Test On Device** QR opens the latest version on your phone, not an old cached one.
> - Your verification badge is what you expect it to be before promising a sensitive-scope feature.

## Related

- [Local Testing](/docs/mini-apps/guides/local-testing) — Verify the app before it ever reaches review.
- [Review And Publishing](/docs/mini-apps/guides/review-and-publishing) — What happens between **In Review** and **Live**.
- [Listing Your App](/docs/mini-apps/guides/listing-your-app) — Metadata, logo, and catalog visibility.
- [User Identity And Email](/docs/mini-apps/reference/user-identity-and-email) — What the pseudonymous user ledger shows and why.
- [Monetization And Stars](/docs/mini-apps/monetization/monetization-and-stars) — What the Earnings tab will control.
