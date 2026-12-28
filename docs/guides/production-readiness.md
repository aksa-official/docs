---
title: Production Readiness
tab: guides
group: Growth And Distribution
order: 22
pitch: A checklist to run through before you submit a version that real people will open.
---

Passing automated checks only gets your build into the review queue. Use this checklist—on your own or by asking your connected AI agent—to clear human review quickly and ship a mini app that holds up when real people open it inside Aksa.

## Minimal Production `manifest.json`

```json
{
  "name": "Daily Water Log",
  "version": "1.0.0",
  "description": "Track your daily glasses of water and check in to your Room.",
  "ageRating": 0,
  "data": { "network": "none" },
  "bridge": { "version": 1, "scopes": ["actions.checkin"] },
  "action": { "title": "Log 8 glasses of water", "minMinutes": 1 }
}
```

## Quick Checklist

| Area | Requirement |
|---|---|
| Manifest | `ageRating` is an honest integer (`0`–`99`); `description` is clear; `version` is newly bumped. |
| Scopes | Declare only the scopes your app actually uses. Sensitive scopes require **Verified** status. |
| Network | Keep `data.network` as `"none"` and bundle all assets locally. |
| Bundle | Single `index.html` (`<= 2 MB`), no inline `on*=` handlers, no `eval` or `new Function`. |
| Resilience | Handle `4001` (denied), `4200` (unavailable), and `no_host` cleanly without blank screens. |
| Branding | Square logo (PNG, JPEG, or WebP, at least `256×256` px) with clear margins for rounded corners. |

## Manifest

- `ageRating` is set honestly. It is required, and an unrated app is rejected.
- `description` explains what the app does in plain English.
- `version` is new. A submitted version never changes, and a rejected version is final.

## Scopes

- Declare only the scopes you use. Adding a scope in a new version triggers a full review.
- Health, location, and profile scopes are sensitive and are only granted to verified developers.
- Ask for permissions when the user needs the feature, or request them up front with `permissions.request`. Handle `denied` and `unavailable` without breaking the app.

## Network

- Prefer no network. Bundle your data and keep `data.network` as `"none"`.
- If you declare origins, each one is reviewed and the CSP allows only those origins.

> [!WARNING] Declared Network Is Not Served Yet
> An app that declares network origins passes the checks with a warning, but declared-network apps are not served yet. The serve layer fails closed. Ship without network for now.

## Page Quality

- One `index.html`, **2 MB** at most.
- Use `addEventListener`, never inline `on*=` handlers. No `eval`, no `new Function`, no `<base>`, no meta refresh.
- No external scripts, styles, fonts, or images.
- Use the Bridge for persistence (`storage.get` / `storage.set`). Direct `localStorage` runs in a sandboxed opaque origin where it may not persist.

## Data

- Collect only what you need and use it only for the purpose stated in your listing.
- Delete personal data when a user asks or revokes consent.
- Report any leak to Aksa right away. See [User Identity And Email](/docs/mini-apps/reference/user-identity-and-email).

## Before You Submit

- Ask your AI agent to run `upload_mini_app_bundle` and `check_mini_app_live({ appId })` on your final `manifest.json` and `index.html`.
- Verify your fallback UI for `4001` (denied), `4200` (unavailable), and `no_host` (preview outside Aksa).
- Upload a clean, square logo (PNG, JPEG, or WebP, at least `256×256` px). It is shown in a rounded square, so keep the edges free.
- Confirm your universal share links use `https://aksaspace.com/app/<id>` (not `apps.aksaspace.com`).

### Example: Ready-To-Publish `check_mini_app_live` Response

```json
{
  "appId": "daily-water-log",
  "live": true,
  "status": "live",
  "liveVersion": "1.0.0",
  "ageRating": 0,
  "publicCatalog": true,
  "universalLink": "https://aksaspace.com/app/daily-water-log",
  "checks": {
    "ok": true,
    "errors": [],
    "warnings": []
  }
}
```

> [!CHECKPOINT] After Launch
> Once published, call `check_mini_app_live({ appId })` to confirm the live version and `ageRating`, scan the QR code in **Applications -> Test On Device**, and enable **Show In Public Catalog** in **Applications -> Settings** when you want your app listed on `aksaspace.com/apps`. Keep your contact email current so reviewers can reach you.

## See Also

- [Automatic Checks](/docs/mini-apps/reference/automatic-checks) — Exact validations run on upload and submit.
- [Error Codes](/docs/mini-apps/reference/error-codes) — Every Bridge and JSON-RPC error code your app should handle.
- [Limits And Quotas](/docs/mini-apps/reference/limits-and-quotas) — Bundle size, storage, and Bridge rate limits.
