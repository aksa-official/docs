---
title: Permissions And Scopes
tab: bridge
group: Aksa Bridge
order: 2
pitch: What you must declare, what the person is asked, and which scopes need a verified developer.
---

A **scope** is a permission your mini app asks a person for before it can use a protected feature on their phone—such as posting a check-in to their Room or saving an event to their calendar. Think of it like a door key: the user decides whether to hand it over the first time your app asks, and they can take it back at any time. If your app only uses local storage, sharing, or the clipboard, you do not need any scopes at all.

> [!NOTE] Open Methods Require Zero Consent
> Methods like `bridge.version`, `context.get`, `storage.*`, `clipboard.write`, `share.open`, `ui.close`, `report.open`, and `stars.spend` need no scope in your manifest and show no permission sheet. `permissions.request` also needs no scope of its own, but it opens a consent sheet for the scopes you request.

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

## Method Permission Matrix

Modelled on the scannable OAuth2 and permission tables in `discord/discord-api-docs`, this matrix maps every documented bridge method to its required scope, runtime prompt, denial or revocation behavior, and exact error code. **Open now** scopes work for any developer; closed and reserved scopes return `4200` for developer apps today and will require a verified developer when they open.

| Method | Required scope | Runtime OS/user prompt | Denied or revoked behavior | Exact error code(s) |
|---|---|---|---|---|
| [`actions.checkIn`](./method-actions-checkin.md) | `actions.checkin` | Yes — first-call consent sheet (open now). | Keeps local progress; no re-prompt loop; falls back to local-only completion. | `4001` (denied/revoked); `4200` (unavailable, scope gated, or no live listing) |
| [`bridge.version`](./method-bridge-version.md) | none | No. | Not applicable (no consent); on an older host, show a fallback experience. | `none` (no consent code; `-32601` unknown method, `4290` rate limit) |
| [`calendar.addEvent`](./method-calendar-addevent.md) | `calendar.write` | No today (reserved, no prompt); when the handler ships, first-call consent sheet. | Offer a manual reminder or copyable summary / `.ics` fallback. | `4200` (every call today); `4001` (denied/revoked when shipped) |
| [`camera.takePhoto`](./method-camera-takephoto.md) | `camera` | No today (scope closed, no prompt); when open, first-call consent sheet for verified developers. | Use a non-camera flow; show a graceful unavailable notice today. | `4200` (today); `4001` (denied/revoked when open) |
| [`clipboard.write`](./method-clipboard-write.md) | none | No permission sheet — every successful write shows the host notice `"<App> copied to the clipboard"`. | Not applicable (no consent); if the device cannot write, show the text for manual copying. | `none` (no consent code; `-32602` invalid params, `4200` unavailable, `4290` rate limit) |
| [`contacts.pick`](./method-contacts-pick.md) | `contacts.pick` | No today (scope closed, no prompt); when open, first-call consent sheet for verified developers. | Offer manual name, handle, or phone entry. | `4200` (today); `4001` (denied/revoked when open) |
| [`context.get`](./method-context-get.md) | none (`userId` requires `profile.basic`) | No — `userId` is `null` until `profile.basic` is granted, which is not an error. | Not applicable (no consent); treat `userId: null` and omitted `actionId` / `roomId` as normal. | `none` (no consent code; `4290` rate limit) |
| [`health.read`](./method-health-read.md) | `health.read` | No today (scope closed, no prompt); when open, first-call consent sheet for verified developers. | Offer manual step or activity entry. | `4200` (today); `4001` (denied/revoked when open) |
| [`identity.claim`](./method-identity-claim.md) | `profile.basic` | No today (scope closed, no prompt); when open, consent shared with `profile.get`. | Continue in anonymous mode; an inactive signing route returns `{ "claim": null }`, not an error. | `4200` (today); `4001` (denied/revoked when open) |
| [`location.getCurrent`](./method-location-getcurrent.md) | `location.foreground` | No today (scope closed, no prompt); when open, first-call consent sheet for verified developers. | Offer a manual city or region picker. | `4200` (today); `4001` (denied/revoked when open) |
| [`notifications.status`](./method-notifications-status.md) | `notifications` | No today (scope closed, no prompt); when shipped, requires `notifications` consent. | Treat notifications as disabled and hide the toggle. | `4200` (today); `4001` (denied/revoked when shipped) |
| [`notifications.subscribe`](./method-notifications-subscribe.md) | `notifications` | No today (scope closed, no prompt); when shipped, first-call consent sheet. | Continue without reminders; do not re-prompt immediately; offer a calendar reminder fallback. | `4200` (today); `4001` (denied/revoked when shipped) |
| [`permissions.request`](./method-permissions-request.md) | none | Yes — one consent sheet for the declared scopes requested; `unavailable` scopes show no sheet. | Per-scope `denied` is remembered; re-enable in **Settings -> Connected Apps**; never prompt in a loop. | `none` — `denied` / `unavailable` in `result.results`; `-32602` invalid params, `-32601` unsupported host, `4290` rate limit |
| [`photos.pick`](./method-photos-pick.md) | `photos.pick` | No today (scope closed, no prompt); when open, first-call consent sheet for verified developers. | Keep the flow working without an attachment (empty selection). | `4200` (today); `4001` (denied/revoked when open) |
| [`profile.get`](./method-profile-get.md) | `profile.basic` | No today (scope closed, no prompt); when open, first-call consent sheet showing name, username, and photo. | Render a generic greeting and continue without profile data. | `4200` (today); `4001` (denied/revoked when open) |
| [`profile.getEmail`](./method-profile-getemail.md) | `profile.email` | No today (scope closed, no prompt); when open, explicit consent sheet that names your app. | Hide the email feature and continue without email; also withheld if developer verification lapses. | `4200` (today); `4001` (denied/revoked when open) |
| [`report.open`](./method-report-open.md) | none | No permission prompt — opens the host-owned report sheet; cancellation returns `ok: false`. | Not applicable (no consent); retry on the next tap if the sheet cannot open. | `none` (no consent code; `-32602` any params, `4200` unavailable, `4290` rate limit) |
| [`share.open`](./method-share-open.md) | none | No permission prompt — opens the system share sheet so the user picks a destination. | Not applicable (no consent); on `4200`, show selectable text or fall back to `clipboard.write`. | `none` (no consent code; `-32602` invalid params, `4200` unavailable, `4290` rate limit) |
| [`stars.spend`](./method-stars-spend.md) | none | No permission prompt — opens the host-owned wallet confirmation sheet; cancellation or ineligibility returns `ok: false`. | Not applicable (no consent); hide or disable the Stars offer without blocking core flows. | `none` (no consent code; `-32602` any params, `4200` unavailable, `4290` rate limit) |
| [`storage.get`](./method-storage-get.md) | none | No. | Not applicable (no consent); missing key returns `null`, and on `4200` use in-memory defaults. | `none` (no consent code; `-32602` invalid params, `4200` unavailable, `4290` rate limit) |
| [`storage.remove`](./method-storage-remove.md) | none | No. | Not applicable (no consent); removing an absent key succeeds, and on `4200` keep the UI usable. | `none` (no consent code; `-32602` invalid params, `4200` unavailable, `4290` rate limit) |
| [`storage.set`](./method-storage-set.md) | none | No. | Not applicable (no consent); on `4200` keep state in memory, and a full store resolves with `{ "ok": false, "reason": "quota" }`. | `none` (no consent code; `-32602` invalid params, `4200` unavailable, `4290` rate limit) |
| [`ui.close`](./method-ui-close.md) | none | No. | Not applicable (no consent); on `4200`, ask the user to tap native Back/Close. | `none` (no consent code; `4200` unavailable, `4290` rate limit, `"no_host"` outside Aksa) |

**Reading the error column.** `4001` is the exact code for a denied or revoked scope, remembered until the user changes it in **Settings -> Connected Apps**. `4200` is what every closed or reserved method returns for developer apps today. Open methods have no consent error code (`none`), though any call can still fail with `-32602` (invalid params), `-32601` (unknown method), `4290` (rate limit), `4003` (disallowed origin), or `-32603` (internal error); see [Error Codes](/docs/mini-apps/reference/error-codes). Sensitive scopes that are closed today will show a first-call consent sheet once they open to verified developers.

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
