---
title: Bridge SDK Overview
tab: bridge
group: Aksa Bridge
order: 0.5
pitch: How your page talks to Aksa, and which page to open for what.
---

Your mini app is a single self-contained web page, and the **Aksa Bridge** (`window.aksa`) is the only channel it has to talk to the host app: who opened it, which Action it belongs to, saving data on the device, and recording check-ins. In plain terms, think of the bridge as a secure post office between your web page and the Aksa app—every call outside the page goes through it, and scoped methods require a matching declaration in `manifest.json`.

> [!NOTE] Check Before Calling
> `window.aksa` is injected before your first script runs inside Aksa and the Studio Simulator, and is `undefined` in a normal browser tab. Always guard calls so your page keeps running cleanly outside Aksa.

## Aksa Bridge Guides

| Guide | What You Learn |
|---|---|
| [Bridge Methods](/docs/mini-apps/bridge/bridge-methods) | Every method your page can call, the scope it needs, and its availability tier. |
| [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) | What you must declare in `manifest.json`, what the user is asked, and which scopes are open today. |
| [Actions And Check-In](/docs/mini-apps/bridge/actions-and-check-in) | How your app opens from an Action and how `actions.checkIn` completes it. |
| [Storage And Context](/docs/mini-apps/bridge/storage-and-context) | Where your app stores data on-device and what launch context it receives. |

## Availability Tiers At A Glance

| Tier | Scope Required | Available Today | Examples |
|---|---|---|---|
| **Open** | None | Yes | `bridge.version`, `context.get`, `storage.*`, `share.open`, `clipboard.write`, `ui.close`, `report.open` |
| **Basic** | Declared in `manifest.bridge.scopes` | Yes | `actions.checkIn` (`actions.checkin`), `stars.spend` (host confirmation sheet) |
| **Reserved** | Not open to developer apps yet | Simulator only (`4200` on phone) | `profile.*`, `identity.claim`, `camera.takePhoto`, `photos.pick`, `location.getCurrent`, `contacts.pick`, `notifications.*`, `health.read`, `calendar.addEvent` |

## The Methods

One page for every method, with its scope, parameters, result, errors and an example.

- **Core:** [bridge.version](/docs/mini-apps/bridge/bridge-version), [context.get](/docs/mini-apps/bridge/context-get), [permissions.request](/docs/mini-apps/bridge/permissions-request), [ui.close](/docs/mini-apps/bridge/ui-close), [report.open](/docs/mini-apps/bridge/report-open).
- **Data:** [storage.get](/docs/mini-apps/bridge/storage-get), [storage.set](/docs/mini-apps/bridge/storage-set), [storage.remove](/docs/mini-apps/bridge/storage-remove).
- **Share:** [share.open](/docs/mini-apps/bridge/share-open), [clipboard.write](/docs/mini-apps/bridge/clipboard-write).
- **Actions and identity:** [actions.checkIn](/docs/mini-apps/bridge/actions-checkin), [profile.get](/docs/mini-apps/bridge/profile-get), [identity.claim](/docs/mini-apps/bridge/identity-claim), [profile.getEmail](/docs/mini-apps/bridge/profile-getemail).
- **Payments:** [stars.spend](/docs/mini-apps/bridge/stars-spend) (host confirmation sheet).
- **Not open yet:** `profile.get`, `identity.claim` and `profile.getEmail` above need scopes that are not open to developer apps yet. We are opening sensitive permissions step by step. For now apps can use check-in and calendar.
- **Device (reserved, not open yet):** these exist in the contract and work in the Simulator, but a developer app cannot declare their scopes yet and the phone answers `4200` until native handlers ship: [camera.takePhoto](/docs/mini-apps/bridge/camera-takephoto), [photos.pick](/docs/mini-apps/bridge/photos-pick), [location.getCurrent](/docs/mini-apps/bridge/location-getcurrent), [contacts.pick](/docs/mini-apps/bridge/contacts-pick), [notifications.status](/docs/mini-apps/bridge/notifications-status), [notifications.subscribe](/docs/mini-apps/bridge/notifications-subscribe), [health.read](/docs/mini-apps/bridge/health-read), [calendar.addEvent](/docs/mini-apps/bridge/calendar-addevent).

## When `window.aksa` Exists

`window.aksa` is put on the page by the host, not by your code and not by the server that serves your file. Verified from the host (`bridgeBootstrapScript` in the Aksa app, the Simulator uses the same script shape):

- **It exists before your first script runs.** The Aksa app injects it at document start, before the page's own content loads. A plain check while the page loads is enough: there is nothing to wait for.
- **Only in the top page.** It is injected into the main frame of the mini app, not into iframes you create inside it.
- **Only inside Aksa.** In the Aksa mini app host and in the Studio Simulator it is there. In a normal browser tab, when you open `index.html` from your disk, or in an uploaded Action page, `window.aksa` is `undefined`. The server that serves your bundle adds nothing to the file.
- **`aksaready` is not a reliable signal.** The host fires that event at the same moment, before your listeners exist, so a listener you add will usually never hear it. Check for `window.aksa` instead.
- **Its shape:** `window.aksa.request({ method, params })` returns a promise, `window.aksa.appId` is your app id and `window.aksa.__v` is the bridge version.

A safe start that works inside Aksa and in any browser:

```js
function inAksa() {
  return typeof window.aksa === "object" && window.aksa !== null && typeof window.aksa.request === "function";
}

function bridge(method, params) {
  if (!inAksa()) {
    const err = new Error("Open this in Aksa");
    err.code = "no_host";
    return Promise.reject(err);
  }
  return window.aksa.request({ method, params: params || {} });
}

bridge("context.get").then(
  (ctx) => start(ctx),
  () => start(null), // outside Aksa, or a host that cannot answer: still run
);
```

If you use [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js), `AksaMini.mode()` and `AksaMini.call()` do this check for you.

## Runtime Helper

- [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js): the small helper that wraps the bridge and falls back to the browser when there is no host, so you can test a page on its own.

## Example JSON-RPC Envelope

Every `window.aksa.request` call resolves with the method's result object or rejects with a JSON-RPC 2.0 error object (see [Error Codes](/docs/mini-apps/reference/error-codes) for every code):

```json
// Request: context.get
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "context.get",
  "params": {}
}

// Response (opened from an Action)
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "v": 1,
    "appId": "water-tracker",
    "userId": null,
    "actionId": "act_9k2mPq7",
    "roomId": "room_3x8vLn2"
  }
}

// Error (method unavailable or scope not open)
{
  "jsonrpc": "2.0",
  "id": 2,
  "error": {
    "code": 4200,
    "message": "Method is not available on this device"
  }
}
```

> [!WARNING] Check Scope Availability Before Shipping
> Scopes like `profile.basic`, `camera.takePhoto`, and `location.whenInUse` are not open to developer apps yet. Calling them on a phone returns `4200` and declaring them blocks submission. See [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes).

> [!TIP] New To Mini Apps?
> Start with [Build Your First App](/docs/mini-apps/guides/build-your-first-app) and test in the simulator using [Local Testing](/docs/mini-apps/guides/local-testing) before wiring up additional bridge methods.

## Bridge Version & Errors

Every manifest targets `bridge.version: 1` (check at runtime with [bridge.version](/docs/mini-apps/bridge/bridge-version)). Every failure the bridge can return is in [Error Codes](/docs/mini-apps/reference/error-codes).
