---
title: Permissions And Scopes
tab: bridge
group: Aksa Bridge
order: 2
pitch: What you must declare, what the person is asked, and which scopes need a verified developer.
---

A **scope** is a permission your mini app asks a person for before it can use a protected feature on their phone—such as posting a check-in to their Room or saving an event to their calendar. Think of it like a door key: the user decides whether to hand it over the first time your app asks, and they can take it back at any time. If your app only uses local storage, sharing, or the clipboard, you do not need any scopes at all.

> [!NOTE] Open Methods Require Zero Consent
> Methods like `bridge.version`, `context.get`, `permissions.request`, `storage.*`, `clipboard.write`, `share.open`, `ui.close`, `report.open`, and `stars.spend` need no scope in your manifest and never prompt the user.

## Declaring Scopes In Your Manifest

List every protected scope your app calls inside `manifest.bridge.scopes`:

```json
{
  "name": "Daily Walk",
  "version": "1.0.0",
  "bridge": {
    "scopes": ["actions.checkin", "calendar.write"]
  }
}
```

## The Rules

- You can only call scopes you declared in `manifest.bridge.scopes`. The automatic checks reject a page that calls a method whose scope is missing.
- The person is asked the first time you call each scope, and their answer is remembered until they change it in **Settings -> Connected Apps**.
- Adding a new scope in a later version triggers a full review.
- Only `actions.checkin` and `calendar.write` are open today. We are opening sensitive permissions step by step. A submission that declares any other scope is rejected with `scope_not_open`, whatever the developer tier, and the phone refuses those methods for developer apps.
- Sensitive scopes (profile, email, location, health, contacts, photos, notifications) will require a **verified** developer when they open. Basic developers may use `actions.checkin` and `calendar.write`. Verification steps are in [Review And Publishing](/docs/mini-apps/guides/review-and-publishing#sensitive-scopes-and-verification).

## Scopes At A Glance

What each scope lets your app do, who may use it, and whether it works on the phone today. **Open now** is the only column that decides whether you can declare it in a submission.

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

## Asking Up Front With `permissions.request`

Call `permissions.request` when you want to check or ask for a scope before the person taps a button that depends on it.

### Request (JSON-RPC)

```json
{
  "jsonrpc": "2.0",
  "id": "perm-1",
  "method": "permissions.request",
  "params": {
    "scopes": ["actions.checkin", "calendar.write"]
  }
}
```

### Request (Bridge SDK)

```js
const res = await window.aksa.request({
  id: "perm-1",
  method: "permissions.request",
  params: { scopes: ["actions.checkin", "calendar.write"] }
});
```

### Example Response

```json
{
  "jsonrpc": "2.0",
  "id": "perm-1",
  "result": {
    "results": {
      "actions.checkin": "granted",
      "calendar.write": "unavailable"
    }
  }
}
```

You get one answer per requested scope:

| Answer | Meaning | What Your App Should Do |
|---|---|---|
| `granted` | You may call methods in this scope. | Enable the feature normally. |
| `denied` | The person said no. Their choice is remembered. | Explain briefly and note they can change it in **Settings -> Connected Apps**. Never prompt in a loop. |
| `unavailable` | The phone or current host cannot offer this scope yet. | Hide or disable the feature cleanly without showing an error. |

### Error Response (Denied, Undeclared, Or Unopened Scope)

Calling a protected method whose scope is missing or not granted returns a JSON-RPC error envelope:

```json
{
  "jsonrpc": "2.0",
  "id": "perm-1",
  "error": {
    "code": 4001,
    "message": "The person did not allow this"
  }
}
```

At submission time, declaring a scope that is not yet open (such as `profile.basic` or `location.foreground`) fails automated checks with HTTP `422` before review (approving or publishing an older version with that scope returns HTTP `409` with the same code):

```json
{
  "ok": false,
  "code": "scope_not_open",
  "checks": {
    "errors": [
      "Scope \"profile.basic\" is not open yet. We are opening sensitive permissions step by step. For now apps can use check-in and calendar."
    ]
  }
}
```

A host without `permissions.request` answers with `-32601` (unknown method), and `AksaMini.requestPermissions` resolves with `supported: false`. Gate features on the returned answers rather than assuming a call will succeed.

> [!TIP] Request Scopes In Context
> Trigger `permissions.request` when the person taps the button that needs the feature—not on initial page load. People are much more likely to allow a permission when they understand why you need it.

> [!WARNING] Ask For Less
> Every extra scope is a reason for a longer review and a reason for a person to say no. Declare only what your app actively uses.

> [!CHECKPOINT] Before You Submit
> Confirm that every scope in `manifest.bridge.scopes` is actually called by your code, is currently listed as **Open now: Yes**, and has a calm fallback when the answer is `denied` or `unavailable`.

See [Bridge Methods](/docs/mini-apps/bridge/bridge-methods) for the scope each method needs, [Error Codes](/docs/mini-apps/reference/error-codes) for the full `4001` and `scope_not_open` contract, and [Handle Errors Gracefully](/docs/mini-apps/guides/handle-errors-gracefully) for a complete fallback pattern.
