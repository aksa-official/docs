---
title: Permissions And Scopes
tab: bridge
group: Aksa Bridge
order: 2
pitch: What you must declare, what the person is asked, and which scopes need a verified developer.
---

A **scope** is a permission your app asks for. Every bridge method belongs to a scope, or to none: the open methods need no permission at all.

## The Rules

- You can only call scopes you declared in `manifest.bridge.scopes`. The automatic checks reject a page that calls a method whose scope is missing.
- The person is asked the first time you call each scope, and the answer is remembered.
- A scope added in a new version triggers a full review.
- Only `actions.checkin` and `calendar.write` are open today. We are opening sensitive permissions step by step. For now apps can use check-in and calendar. A submission that declares any other scope is rejected with the code `scope_not_open`, whatever the developer tier, and the phone refuses those methods for developer apps.
- Sensitive scopes (profile, email, location, health, contacts, photos, notifications) will need a **verified** developer when they open. Basic developers may use `actions.checkin` and `calendar.write`. Verification steps are in [Review And Publishing](/docs/mini-apps/guides/review-and-publishing#sensitive-scopes-and-verification).

## Scopes At A Glance

What each scope would let your app do, who may use it, and whether it works on the phone today. "Open now" is the only column that decides whether you can declare it.

| Scope | What it allows | Who | Open now | On the phone today |
|---|---|---|---|---|
| `actions.checkin` | Post a check-in to the Action's Room (`actions.checkIn`). | Any developer | Yes | Works. |
| `calendar.write` | Add an event to the person's calendar (`calendar.addEvent`). | Any developer | Yes | Not wired yet: answers `4200`. |
| `profile.basic` | Name, username and photo (`profile.get`), a per-app signed identity claim (`identity.claim`) and your per-app `userId` in `context.get`. | Verified | Not open yet | Aksa apps only. |
| `profile.email` | The account email (`profile.getEmail`), with its own consent that names your app. | Verified | Not open yet | Aksa apps only. |
| `camera` | Take a photo (`camera.takePhoto`). | Verified | Not open yet | Answers `4200`: no native handler. |
| `photos.pick` | Photos the person picks (`photos.pick`). | Verified | Not open yet | Answers `4200`: no native handler. |
| `location.foreground` | The phone's location while the person uses the app (`location.getCurrent`). | Verified | Not open yet | Answers `4200`: no native handler. |
| `contacts.pick` | One contact the person picks (`contacts.pick`). | Verified | Not open yet | Answers `4200`: no native handler. |
| `notifications` | Ask to send notifications through Aksa (`notifications.status`, `notifications.subscribe`). | Verified | Not open yet | Answers `4200`: no native handler. |
| `health.read` | Steps and activity from the phone's health data (`health.read`). | Verified | Not open yet | Answers `4200`: no native handler. |

The open methods (`bridge.version`, `context.get`, `permissions.request`, `storage.*`, `clipboard.write`, `share.open`, `ui.close`, `report.open`, `stars.spend`) need no scope. Opening soon: the other scopes, no dates.

## Asking Up Front

To ask before the person needs the feature, use `permissions.request`:

```js
window.aksa.request({ method: "permissions.request", params: { scopes: ["actions.checkin"] } })
```

You get one answer per scope:

| Answer | Meaning |
|---|---|
| `granted` | You may call it. |
| `denied` | The person said no. It is remembered, and they can only change it in Settings under Connected Apps. |
| `unavailable` | The phone cannot offer it, for example an iOS-restricted native scope. |

A host without the method answers an unknown-method error, and `AksaMini.requestPermissions` then resolves `supported: false`. Gate features on the answers, not on the call succeeding. Only scopes in your manifest can come back granted.

> [!WARNING] Ask For Less
> Every extra scope is a reason for a longer review and a reason for a person to say no. Declare only what the app uses.

See [Bridge Methods](/docs/mini-apps/bridge/bridge-methods) for the scope each method needs.
