---
title: Listing Your App
tab: guides
group: Growth And Distribution
order: 20
pitch: How people find your app, how the Public Catalog works, and how to edit your listing.
---

A listing controls how your Mini App appears inside Aksa, in the Public Catalog, and in shared links. Aksa creates the listing when you submit your first version, and makes it discoverable as soon as an approved version goes live.

> [!NOTE] Always Share The Universal Link
> Use `https://aksaspace.com/app/<id>` in marketing, Rooms, and chats. Never share `https://apps.aksaspace.com/app/<id>`, which is the isolated WebView serve origin.

## Where People Find You

1. **The Action `[Page]` picker.** When someone creates an Action and taps the **`[Page]`** token, live apps appear in **Suggested Mini Apps** inside the Choose Mini App sheet.
2. **Public Catalog (`/apps`).** Under **Applications -> `<Your App>` -> Settings**, **Show In Public Catalog** is on by default for new apps; turn it off to share only by link. Any live, age-rated app that is opted in appears at `https://aksaspace.com/apps` (filterable by category) and gets a shareable detail page at `https://aksaspace.com/apps/<id>` with Open in Aksa, Get Aksa, and Share. Unpublishing, suspending, or removing the app drops it from the catalog immediately.
3. **Universal share link.** Always share `https://aksaspace.com/app/<id>` (not `https://apps.aksaspace.com/app/<id>`, which is the isolated WebView serve origin).
4. **Rooms.** An app can be installed in a Room and shared as a Room card only while it is live, has a live version, and has an age rating.

## What Shapes The Listing

| Field / Asset | What people see |
|---|---|
| `name` | The title, 1 to 30 characters. |
| `description` | 10 to 300 characters explaining what the app does in plain words. |
| `category` | One of `faith`, `health`, `productivity`, `learning`, `mind`, `finance`, `social`, `other`. |
| App logo | Uploaded in Developer Studio, like a Play Store or App Store icon: one square PNG, JPEG or WebP, at least `256×256` px and up to 5 MB. Aksa shrinks it to fit. Required for a new app. |
| `action.title` & `action.minMinutes` | Suggested title and minimum minutes when someone creates an Action with your app. |
| `ageRating` | Required whole number (0–99). See [Age Rating And Content](/docs/mini-apps/policies/age-rating-and-content). |

## Editing Without A Code Rebuild

You can update your app's **name**, **description**, **category**, **suggested Action**, **logo**, and **Show In Public Catalog** switch directly from **Applications -> `<Your App>` -> Settings** without submitting a new code bundle. Submitting a new code version is only needed when `index.html`, `scopes`, `ageRating`, or `data.network` change.

## Keeping It Healthy

- A new approved + published code version replaces the previous live version.
- If an app is unpublished or suspended, it leaves the picker and the Public Catalog and shows "This Mini App Is Not Available".
- Keep your contact email current in **Developer Profile** so reviewers can reach you.

See [Review And Publishing](/docs/mini-apps/guides/review-and-publishing) for the path from submit to live.
