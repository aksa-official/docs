---
title: Listing Your App
tab: guides
group: Growth And Distribution
order: 20
pitch: How people find your app, how the Public Catalog works, and how to edit your listing.
---

A listing is your Mini App's storefront window: it controls how your app appears inside Aksa, in the Public Catalog, and in shared links. Aksa creates the listing automatically when you submit your first version, and makes it discoverable as soon as an approved version goes live.

> [!NOTE] Always Share The Universal Link
> Use `https://aksaspace.com/app/<id>` in marketing, Rooms, and chats. Never share `https://apps.aksaspace.com/app/<id>`, which is the isolated WebView serve origin.

| URL | Purpose | Share With Users? |
|---|---|---|
| `https://aksaspace.com/app/<id>` | Universal link that opens in Aksa with Get Aksa fallback. | Yes |
| `https://aksaspace.com/apps/<id>` | Public Catalog detail page (when catalog listing is enabled). | Yes |
| `https://apps.aksaspace.com/app/<id>` | Isolated WebView serve origin inside Aksa. | No |

## Where People Find You

| Surface | Requirement | What users see |
|---|---|---|
| **Action `[Page]` picker** | Live version + age rating | Listed in **Suggested Mini Apps** inside the Choose Mini App sheet. |
| **Public Catalog (`/apps`)** | Live version + age rating + **Show In Public Catalog** enabled | Appears at `https://aksaspace.com/apps` and gets a detail page at `https://aksaspace.com/apps/<id>`. |
| **Universal share link** | Live version | `https://aksaspace.com/app/<id>` opens directly in Aksa with Open in Aksa, Get Aksa, and Share fallback. |
| **Rooms** | Live version + age rating | Installable in a Room and shareable as a Room card. |

Unpublishing, suspending, or removing the app drops it from the Public Catalog and Room pickers immediately.

## What Shapes The Listing

| Field / Asset | What people see |
|---|---|
| `name` | The title, 1 to 30 characters. |
| `description` | 10 to 300 characters explaining what the app does in plain words. |
| `category` | One of `faith`, `health`, `productivity`, `learning`, `mind`, `finance`, `social`, `other`. |
| App logo | Uploaded in Developer Studio, like a Play Store or App Store icon: one square PNG, JPEG or WebP, at least `256×256` px and up to 5 MB. Aksa shrinks it to fit. Required for a new app. |
| `action.title` & `action.minMinutes` | Suggested title and minimum minutes when someone creates an Action with your app. |
| `ageRating` | Required whole number (0–99). See [Age Rating And Content](/docs/mini-apps/policies/age-rating-and-content). |

### Example Manifest Metadata

```json
{
  "manifestVersion": 1,
  "id": "app_daily_steps",
  "version": "1.2.0",
  "name": "Daily Steps",
  "description": "Log your daily walk and check in once you hit your step goal.",
  "category": "health",
  "ageRating": 4,
  "action": {
    "title": "Walk 5,000 steps",
    "minMinutes": 20
  }
}
```

## Editing Without A Code Rebuild

You can update your app's **name**, **description**, **category**, **suggested Action**, **logo**, and **Show In Public Catalog** switch directly from **Applications -> `<Your App>` -> Settings** without submitting a new code bundle. Submitting a new code version is only needed when `index.html`, `scopes`, `ageRating`, or `data.network` change.

> [!TIP] Write Descriptions For Skimmers
> Lead with the verb and the outcome (for example, "Track your reading streak in 5 minutes a day") rather than technical terms like WebView or JSON-RPC.

## Keeping It Healthy

- A new approved + published code version replaces the previous live version.
- If an app is unpublished or suspended, it leaves the picker and the Public Catalog and shows "This Mini App Is Not Available".
- Keep your contact email current in **Developer Profile** so reviewers can reach you.

> [!CHECKPOINT] Listing Ready To Share?
> Before sharing your link, verify your app logo is crisp at small sizes, `description` explains the core habit in one sentence, and the link uses `https://aksaspace.com/app/<id>`.

See also [Review And Publishing](/docs/mini-apps/guides/review-and-publishing), [Production Readiness](/docs/mini-apps/guides/production-readiness), and [Age Rating And Content](/docs/mini-apps/policies/age-rating-and-content).
