---
title: Review And Publishing
tab: guides
group: Growth And Distribution
order: 21
pitch: What happens between Submit and Live, whether you publish with your AI agent or in Developer Studio.
---

Publishing a mini app works much like submitting an app to a storefront: automated checks run first, a human reviewer checks quality and safety, and only after approval is it published live. Every mini app version follows the same lifecycle from draft to live — whether you submit through your connected AI agent or in [Developer Studio](/developers/apps).

## Submit With Your AI Agent

You can submit and iterate on a mini app without manually editing files or forms:

1. Connect your AI agent via **Aksa mobile app -> Settings -> Connect Your Agent**.
2. Ask your agent to submit your app for review. It calls `submit_mini_app_for_review` and asks for your explicit **yes** before sending (`409 confirmation_required`).
3. If a reviewer leaves feedback, say *"Fix the review feedback on my Mini App."* Your agent runs `fix_mini_app_review_feedback`, reads `versions[].reviewerNote`, bumps `manifest.version`, re-uploads, verifies with `check_mini_app_live`, and resubmits.

### Example: `409 confirmation_required` On Submit

```json
{
  "ok": false,
  "code": "confirmation_required",
  "details": {
    "summary": "Submit 'Glass Counter' v1.0.1 for review (publicCatalog: false)?"
  }
}
```

Once the person explicitly agrees, your agent resends `submit_mini_app_for_review` with `"confirmed": true`.

## Lifecycle From Submit To Live

| Stage | Status | What happens |
|---|---|---|
| 1. Submit | `in_review` | Automated checks run first. If they pass, the version enters the review queue. |
| 2. Review | `in_review` | An Aksa admin inspects check results, warnings, new scopes, and tests the app. |
| 3. Decision | `approved` or `rejected` | A rejection always carries a reviewer note. Rejected versions are final — bump `version` to resubmit. |
| 4. Publish | `live` | An admin publishes the approved version; the previous live version becomes `superseded`. |

> [!NOTE] Approval Is Not Publication
> An approved version is not live yet. Publishing is a separate step.

## Versions Never Change

Once submitted, a version's files are immutable. Every fix requires a new version number strictly higher than the current live version: a lower number is refused at submit and cannot be approved or published once a newer version is live.

## Managing Visibility In Settings

From **Applications -> `<Your App>` -> Settings** in [Developer Studio](/developers/apps) (or via MCP `update_mini_app`), you control your listing lifecycle directly:

- **Withdraw From Review:** Pull an `in_review` submission back to `draft` if you spot an issue before review finishes (your live version stays untouched).
- **Unpublish App:** Move a `live` app to `unlisted`. It immediately disappears from the Aksa picker and the `/apps` Public Catalog and stops serving to users.
- **Publish Live:** Move an `unlisted` app back to `live` immediately if it already has an approved `liveVersion` and your developer account is in good standing.
- **Remove App:** Permanently retire an app (`live` or `unlisted` -> `removed`) behind an App ID confirmation dialog. Removed apps cannot be reclaimed or edited.

`publicCatalog` defaults to `false` when submitting via MCP `submit_mini_app_for_review` unless you explicitly opt in to public listing.

## Sensitive Scopes And Verification

Every developer starts on **Basic**, which allows `actions.checkin` and `calendar.write`. Those are the only scopes open today for every tier: sensitive permissions are being opened step by step. A submission that declares `profile.basic`, `profile.email`, `location.foreground`, `health.read`, `contacts.pick`, `photos.pick`, `notifications`, or `camera` is rejected with `scope_not_open`, even for a **Verified** developer. When a scope opens, it will require **Verified** status.

### Requesting Verification

1. Open **Account Menu -> Developer Profile** in [Developer Studio](/developers/apps) (or click **Request Verification** on Home).
2. Confirm your Aksa account email is verified, fill in your publisher name and contact email, and accept the current [Developer Terms](/docs/mini-apps/policies/developer-terms).
3. Click **Request Verification**. Your profile moves to **Verification Pending** and enters the admin queue.
4. Verification is a manual identity or company check performed outside Aksa. Aksa stores only the decision, reviewer ID, timestamp, and note — never your ID documents.
5. Once approved, your tier becomes **Verified Publisher**. If rejected, read the reviewer note in **Developer Profile**, update your details, and click **Re-request Verification**.

> [!WARNING] Suspension
> Aksa can suspend an app at any time. A suspended app leaves the picker and shows "This Mini App Is Not Available". See [Enforcement](/docs/mini-apps/policies/enforcement).

## See Also

- [Listing Your App](/docs/mini-apps/guides/listing-your-app) — Control `/apps` Public Catalog visibility and universal links.
- [Automatic Checks](/docs/mini-apps/reference/automatic-checks) — Inspect the automated checks that run before review.
- [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) — Check which scopes are open today vs. coming later.
- [Debugging And Troubleshooting](/docs/mini-apps/guides/debugging-and-troubleshooting) — Diagnose live serving and submission issues.
