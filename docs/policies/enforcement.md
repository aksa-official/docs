---
title: Enforcement
tab: policies
group: Enforcement
order: 6
pitch: What Aksa can do when a rule is broken, and what people see when it does.
---

When a mini app or developer account breaks the [Developer Policy](/docs/mini-apps/policies/developer-policy) or [Developer Terms](/docs/mini-apps/policies/developer-terms), Aksa applies the smallest action needed to protect users and the platform.

## What Aksa Can Do

| Action | What happens | Reversible? |
|---|---|---|
| Reject a version | The submitted version is final and carries a reviewer note. Fix the issue and submit a new version number. | No (submit a new version) |
| Suspend an app | It leaves the picker immediately and people who open it see "This Mini App Is Not Available". | Yes |
| Remove an app | The app is permanently removed from the catalog and cannot be republished under the same slug. | No |
| Suspend a developer | All new submissions across the developer's apps are blocked. | Yes |
| Reverse Stars | A new immutable ledger entry cancels the earlier credit. | No |

## Why Aksa Acts

Enforcement follows safety concerns, abuse reports, a breach of the [Developer Policy](/docs/mini-apps/policies/developer-policy), legal requests, or harm to users. A suspension takes effect the next time someone opens the app, with or without prior notice.

> [!WARNING] Automated Checks Are Not The Final Word
> Passing automated checks only clears your build for human review. Reviewers and post-launch monitoring can still reject or suspend an app if real-world behavior violates policy.

## What You Can Do

- Use **Applications -> Settings** to **Withdraw From Review**, **Unpublish App**, **Publish Live**, or **Remove App** yourself.
- Keep your contact email current in **Developer Profile** so reviewers can reach you before or after an action.
- Read the rejection note under **Applications -> Versions** and address every item in a new version before resubmitting.

> [!CHECKPOINT] Before Resubmitting A Rejected Version
> Bump `version` in your manifest, verify every item from the reviewer note is fixed locally, and re-run automated checks via `check_mini_app_live` or Developer Studio.

> [!NOTE] Need Help Or Want To Appeal?
> Contact Aksa support from the email on your Developer Profile or send a report in the Aksa app if you believe a review decision or enforcement action was made in error.
