---
title: Age Rating And Content
tab: policies
group: Content And Data
order: 4
pitch: Why every app declares a rating, and what Aksa does with it.
---

Every mini app **declares a content rating** in its manifest as `ageRating`, a whole number from 0 to 99. It is required to submit: an app without a rating is rejected, and an unrated listing is never served.

## Choose It Honestly

Pick the lowest age the content is suitable for. Reviewers read the app, so a rating that does not fit can come back as a rejection. Changing the rating is a new version.

## What Aksa Does With It

- The rating travels with the listing, so software above a person's age can be identified.
- Aksa can limit access for people under the rating, using the age they have declared or that the store reports for them. This mechanism exists and is switched off until Aksa turns it on.
- When it is on, a person with no age on file is never treated as old enough for software above the app's rating. It fails closed.

## Content Rules

The rating does not make unsuitable content acceptable. The [Developer Policy](/docs/mini-apps/policies/developer-policy) still applies: nothing unlawful, hateful, sexual or deceptive, religious content must be accurate, and health apps must not claim to diagnose or treat.

> [!NOTE] Why It Is Required
> App stores expect a platform that hosts third-party software to let people identify software above their age and to restrict access by age. The rating is what makes that possible.
