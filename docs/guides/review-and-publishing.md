---
title: Review And Publishing
tab: guides
group: Growth And Distribution
order: 21
pitch: What happens between Submit and Live, whether you publish with your AI agent or in Developer Studio.
---

## Build & Submit With Your AI Agent (No Coding Needed)

You can submit a Mini App without touching a file or form:

1. Connect your AI agent via **Aksa mobile app -> Settings -> Connect Your Agent**.
2. Ask your agent to submit your app for review. It calls `submit_mini_app_for_review` and asks for your explicit **yes** before sending (`409 confirmation_required`).
3. If a reviewer leaves feedback, tell your agent *"Fix the review feedback on my Mini App."* It runs `fix_mini_app_review_feedback`, reads `versions[].reviewerNote`, bumps `manifest.version`, re-uploads, verifies with `check_mini_app_live`, and resubmits.

## The Path From Submit To Live

Every version goes through the same path:

1. **Submit.** Automatic checks run first. If they pass, the version moves to **in review**.
2. **Review.** An Aksa admin reads the check results, including any warnings, new scopes and sensitive scopes, and tests the app.
3. **Approve or reject.** A reject always carries a note that you can read in Developer Studio or via MCP `get_mini_app`. A rejected version is final, so fix the problem and submit a new version number.
4. **Publish.** An admin publishes the approved version. It becomes **live** and the previous live version becomes **superseded**.

> [!NOTE] Approval Is Not Publication
> An approved version is not live yet. Publishing is a separate step.

## Versions Never Change

Once submitted, a version's files are fixed. A fix is always a new version number, higher than the version that is live: a lower number is refused at submit and cannot be approved or published once a newer version is live.

## Managing Visibility In Settings

From **Applications -> `<Your App>` -> Settings** in [Developer Studio](/developers/apps) (or via MCP `update_mini_app`), you control your own listing lifecycle without waiting on support:

- **Withdraw From Review:** Pull an `in_review` submission back to `draft` if you spot an issue before review finishes (your live version stays untouched).
- **Unpublish App:** Move a `live` app to `unlisted`. It immediately disappears from the Aksa picker and the `/apps` Public Catalog and stops serving to users.
- **Publish Live:** Move an `unlisted` app back to `live` immediately if it already has an approved `liveVersion` and your developer account is in good standing (no second review required).
- **Remove App:** Permanently retire an app (`live` or `unlisted` -> `removed`) behind an App ID confirmation dialog. Removed apps cannot be reclaimed or edited.

`publicCatalog` defaults to `false` when submitting via MCP `submit_mini_app_for_review` unless you explicitly ask to list publicly.

## Sensitive Scopes And Verification

Every developer starts on **Basic**, which allows `actions.checkin` and `calendar.write`. Those are also the only scopes open today, for every tier: We are opening sensitive permissions step by step. For now apps can use check-in and calendar. A submission that declares `profile.basic`, `profile.email`, `location.foreground`, `health.read`, `contacts.pick`, `photos.pick`, `notifications` or `camera` is rejected with the code `scope_not_open`, even for a **Verified** developer, and an older version that stores one cannot be approved or published. When a scope opens, it will need a **Verified** developer.

### How To Request Verification

1. Open **Account Menu -> Developer Profile** in [Developer Studio](/developers/apps) (or click **Request Verification** on Home).
2. Confirm your Aksa account email is verified, fill in your publisher name and contact email, and accept the current Developer Terms.
3. Click **Request Verification**. Your profile moves to **Verification Pending** and enters the admin verification queue.
4. Verification is a manual identity or company check performed outside Aksa. Aksa stores only the decision, reviewer id, timestamp and note, never your ID documents.
5. Once approved, your tier becomes **Verified Publisher**. If rejected, read the reviewer's note in the **Developer Profile** modal, update your details and click **Re-request Verification**.

## Suspension

Aksa can suspend an app. It leaves the picker, and people who open it see "This Mini App Is Not Available". A suspended developer cannot submit new versions.
