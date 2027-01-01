---
title: Bridge Methods
tab: bridge
group: Aksa Bridge
order: 0.6
pitch: Every method your mini app can call through the Aksa Bridge, with its scope and availability tier.
---

Every method your page can call through `window.aksa.request({ method, params })` is listed here, grouped by what you need to use it today. Think of this as the table of contents for the Bridge SDK: pick a method, check its scope, then open its page for parameters, results, errors, and a working example.

The three tiers match [Availability Tiers At A Glance](/docs/mini-apps/bridge/bridge-overview#availability-tiers-at-a-glance): **Open** methods need no declaration at all, **Basic** methods use a scope you declare in `manifest.bridge.scopes`, and **Reserved** methods work in the Studio Simulator but answer `4200` on a phone for developer apps. If you only use storage, sharing, and check-ins, you can ship without asking for a single sensitive permission.

## Open Methods

No scope declaration in `manifest.json` and no permission sheet. These are ready for any developer app today.

| Method | What it does | Scope | Link |
|---|---|---|---|
| `bridge.version` | Asks the host which bridge version it speaks. | None | [Details](/docs/mini-apps/bridge/method-bridge-version) |
| `context.get` | Tells your app where it was opened from and, with consent, who the person is to your app. | None (`userId` needs `profile.basic`) | [Details](/docs/mini-apps/bridge/method-context-get) |
| `permissions.request` | Asks for your declared scopes up front and reports one answer per scope. | None (opens a consent sheet for the scopes you request) | [Details](/docs/mini-apps/bridge/method-permissions-request) |
| `ui.close` | Closes your app and returns to Aksa. | None | [Details](/docs/mini-apps/bridge/method-ui-close) |
| `report.open` | Opens the host's report sheet for your app. | None | [Details](/docs/mini-apps/bridge/method-report-open) |
| `storage.get` | Reads one value from your app's own storage on the phone. | None | [Details](/docs/mini-apps/bridge/method-storage-get) |
| `storage.set` | Writes one value to your app's own storage on the phone. | None | [Details](/docs/mini-apps/bridge/method-storage-set) |
| `storage.remove` | Deletes one value from your app's own storage on the phone. | None | [Details](/docs/mini-apps/bridge/method-storage-remove) |
| `share.open` | Opens the phone's share sheet with text from your app. | None | [Details](/docs/mini-apps/bridge/method-share-open) |
| `clipboard.write` | Copies text to the clipboard. | None | [Details](/docs/mini-apps/bridge/method-clipboard-write) |

## Basic Methods

Declared in `manifest.bridge.scopes` and available for developer apps today. The person sees a consent sheet the first time a scoped call runs, and can change their answer in **Settings -> Connected Apps**.

| Method | What it does | Scope | Link |
|---|---|---|---|
| `actions.checkIn` | Reports a finished activity to the Action or Room your app was opened from. | `actions.checkin` | [Details](/docs/mini-apps/bridge/method-actions-checkin) |
| `stars.spend` | Asks the person to confirm a Star gift or spend in your app. | None (host confirmation sheet) | [Details](/docs/mini-apps/bridge/method-stars-spend) |

## Reserved Methods

These methods exist in the bridge contract and work in the Studio Simulator, but developer apps cannot declare their scopes yet (and `calendar.write` has no phone handler yet), so a phone call answers `4200`. We are opening sensitive permissions step by step; when they open, they will require a verified developer. Design a calm fallback now so your app keeps working either way.

| Method | What it does | Scope | Link |
|---|---|---|---|
| `profile.get` | Reads the person's name, username and photo, with consent. | `profile.basic` | [Details](/docs/mini-apps/bridge/method-profile-get) |
| `identity.claim` | Gives your own server a signed proof of the person's per-app identity. | `profile.basic` | [Details](/docs/mini-apps/bridge/method-identity-claim) |
| `profile.getEmail` | Reads the person's email address, with explicit consent, for verified developers only. | `profile.email` | [Details](/docs/mini-apps/bridge/method-profile-getemail) |
| `camera.takePhoto` | Takes a photo with the camera. | `camera` | [Details](/docs/mini-apps/bridge/method-camera-takephoto) |
| `photos.pick` | Lets the person pick photos. | `photos.pick` | [Details](/docs/mini-apps/bridge/method-photos-pick) |
| `location.getCurrent` | Reads the current location while the app is open. | `location.foreground` | [Details](/docs/mini-apps/bridge/method-location-getcurrent) |
| `contacts.pick` | Lets the person pick a contact. | `contacts.pick` | [Details](/docs/mini-apps/bridge/method-contacts-pick) |
| `notifications.status` | Reads whether notifications are on. | `notifications` | [Details](/docs/mini-apps/bridge/method-notifications-status) |
| `notifications.subscribe` | Asks to send notifications through Aksa. | `notifications` | [Details](/docs/mini-apps/bridge/method-notifications-subscribe) |
| `health.read` | Reads steps and activity (read only). | `health.read` | [Details](/docs/mini-apps/bridge/method-health-read) |
| `calendar.addEvent` | Adds an event to the calendar. | `calendar.write` | [Details](/docs/mini-apps/bridge/method-calendar-addevent) |

## Next Steps

- [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes): how to declare scopes, what the person is asked, and the full method permission matrix.
- [Actions And Check-In](/docs/mini-apps/bridge/actions-and-check-in): how an Action launches your app and how `actions.checkIn` finishes it.
- [Storage And Context](/docs/mini-apps/bridge/storage-and-context): save progress on the device and read the launch context.
- [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js): a small helper that wraps these calls and falls back gracefully in a normal browser.
- [Error Codes](/docs/mini-apps/reference/error-codes): every code a call can fail with, including `4001` (denied) and `4200` (unavailable).
