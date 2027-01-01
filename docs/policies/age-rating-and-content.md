---
title: Age Rating And Content
tab: policies
group: Content And Data
order: 4
pitch: Why every app declares a rating, and what Aksa does with it.
---

Every mini app must **declare a content rating** in its manifest as `ageRating`, a whole number from `0` to `99`. The rating tells people—and Aksa—what ages the content suits, similar to a film or app-store rating. It is required at submission: an app without a valid `ageRating` is rejected by automated checks, and an unrated listing is never served to users.

```json
{
  "name": "Daily Steps",
  "slug": "daily-steps",
  "version": "1.0.0",
  "ageRating": 4,
  "category": "health",
  "permissions": ["health.read"]
}
```

## Where The Rating Is Used

| Stage | What happens |
|---|---|
| Submission | Automated checks reject the build if `ageRating` is missing or not a whole number 0–99. |
| Review | A human reviewer compares the declared rating against the app's actual text, imagery, and user-generated content. |
| Listing | The rating travels with the published listing so people can see what ages an app suits. |
| Access | Aksa can limit access for people under the rating using their declared age or the age reported by the app store. |

## Choose It Honestly

Pick the lowest age the content is genuinely suitable for. Changing `ageRating` requires submitting a new version.

| Rating range | Typical fit |
|---|---|
| `0` – `4` | General utilities, counters, timers, reading logs, and family-friendly tools. |
| `9` – `12` | Mild thematic content, community journals, or guided reflections. |
| `13` – `17` | Social or mature discussion topics that are still within Developer Policy. |
| `18+` | Restricted only if permitted by store rules and Developer Policy. |

> [!WARNING] Understated Ratings Come Back As Rejections
> Reviewers inspect your app during review. A rating set lower than the content justifies is rejected with a note, which costs you another review cycle—declare it honestly the first time.

## Age Gating Fails Closed

When age gating is active, a person with no age on file is **never** treated as old enough for software above the app's rating. A missing age is handled as "not permitted," never as "permitted."

## Content Rules

A higher rating does not make unsuitable content acceptable. The [Developer Policy](/docs/mini-apps/policies/developer-policy) still applies to every app: nothing unlawful, hateful, sexual, or deceptive; religious content must be accurate; and health apps must not claim to diagnose or treat medical conditions. Violations are handled under [Enforcement](/docs/mini-apps/policies/enforcement).

> [!CHECKPOINT] Before You Submit
> Confirm `ageRating` is a whole integer between `0` and `99` in `manifest.json` and matches the actual text, imagery, and user-generated content inside your app.

> [!NOTE] Why It Is Required
> App stores expect a platform that hosts third-party software to let people identify software above their age and to restrict access by age. The `ageRating` field is what makes that possible.

## See Also

- [Developer Policy](/docs/mini-apps/policies/developer-policy) — The content rules every rating level must still follow.
- [Review And Publishing](/docs/mini-apps/guides/review-and-publishing) — The full submission lifecycle and what reviewers check.
- [Automatic Checks](/docs/mini-apps/reference/automatic-checks) — Every check error and warning, including invalid `ageRating`.
- [Listing Your App](/docs/mini-apps/guides/listing-your-app) — How the rating appears on your public listing.
- [Enforcement](/docs/mini-apps/policies/enforcement) — What happens when content rules are broken.
