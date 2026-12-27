---
title: Age Rating And Content
tab: policies
group: Content And Data
order: 4
pitch: Why every app declares a rating, and what Aksa does with it.
---

Every mini app must **declare a content rating** in its manifest as `ageRating`, a whole number from `0` to `99`. It is required at submission: an app without a valid `ageRating` is rejected by automated checks, and an unrated listing is never served to users.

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

## Choose It Honestly

Pick the lowest age the content is genuinely suitable for. Reviewers inspect your app during review, so an understated rating comes back as a rejection with a note. Changing `ageRating` requires submitting a new version.

| Rating range | Typical fit |
|---|---|
| `0` – `4` | General utilities, counters, timers, reading logs, and family-friendly tools. |
| `9` – `12` | Mild thematic content, community journals, or guided reflections. |
| `13` – `17` | Social or mature discussion topics that are still within Developer Policy. |
| `18+` | Restricted only if permitted by store rules and Developer Policy. |

## What Aksa Does With It

- The rating travels with the published listing so software above a person's age can be identified before launch.
- Aksa can limit access for people under the rating using their declared age or the age reported by the app store.
- When age gating is active, a person with no age on file is **never** treated as old enough for software above the app's rating — it fails closed.

## Content Rules

A higher rating does not make unsuitable content acceptable. The [Developer Policy](/docs/mini-apps/policies/developer-policy) still applies to every app: nothing unlawful, hateful, sexual, or deceptive; religious content must be accurate; and health apps must not claim to diagnose or treat medical conditions. See also [Review And Publishing](/docs/mini-apps/guides/review-and-publishing).

> [!CHECKPOINT] Before You Submit
> Confirm `ageRating` is a whole integer between `0` and `99` in `manifest.json` and matches the actual text, imagery, and user-generated content inside your app.

> [!NOTE] Why It Is Required
> App stores expect a platform that hosts third-party software to let people identify software above their age and to restrict access by age. The `ageRating` field is what makes that possible.
