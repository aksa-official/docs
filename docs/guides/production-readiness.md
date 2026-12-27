---
title: Production Readiness
tab: guides
group: Growth And Distribution
order: 22
pitch: A checklist to run through before you submit a version that real people will open.
---

Passing the automatic checks gets you to review. This list is about getting through review and being safe to run.

## Manifest

- `ageRating` is set honestly. It is required, and an unrated app is rejected.
- `description` says what the app does in plain words.
- `version` is new. A submitted version never changes, and a rejected version is final.

## Scopes

- Declare only the scopes you use. Adding a scope in a new version triggers a full review.
- Health, location and profile scopes are sensitive and are only granted to verified developers.
- Ask for permissions when the user needs the feature, or request them up front with `permissions.request`. Handle `denied` and `unavailable` without breaking the app.

## Network

- Prefer no network. Bundle your data and keep `data.network` as `"none"`.
- If you declare origins, each one is reviewed and the CSP allows only those origins.

> [!WARNING] Declared Network Is Not Served Yet
> An app that declares network origins passes the checks with a warning, but declared-network apps are not served yet. The serve layer fails closed. Ship without network for now.

## Page Quality

- One `index.html`, 2 MB at most.
- Use `addEventListener`, never inline `on*=` handlers. No `eval`, no `new Function`, no `<base>`, no meta refresh.
- No external scripts, styles, fonts or images.
- Use the bridge for storage. Direct `localStorage` runs in a sandboxed opaque origin where it may not work.

## Data

- Collect only what you need and use it only for the purpose in your listing.
- Delete personal data when a user asks or revokes consent.
- Report any leak to Aksa right away. See [User Identity And Email](/docs/mini-apps/reference/user-identity-and-email).

## Before You Submit

- Ask your AI agent to run `upload_mini_app_bundle` and `check_mini_app_live({ appId })` on your final `manifest.json` and `index.html`.
- Verify your fallback UI for `4001` (denied), `4200` (unavailable), and `no_host` (preview outside Aksa).
- Upload a clean, square logo (PNG, JPEG or WebP, at least `256×256` px). It is shown in a rounded square, so keep the edges free.
- Confirm your universal share links use `https://aksaspace.com/app/<id>` (not `apps.aksaspace.com`).

## After Launch

Once published, ask your AI agent to call `check_mini_app_live({ appId })` to confirm your app answers Online with the expected live version and age rating, and scan the QR code in **Applications -> Test On Device** in Developer Studio. Enable **Show In Public Catalog** in **Applications -> Settings** when you want your app listed on `aksaspace.com/apps`. Aksa can suspend an app, and the host then answers "This Mini App Is Not Available". Keep your contact email current so reviewers can reach you.
