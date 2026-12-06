---
title: Bridge SDK Overview
tab: bridge
group: Aksa Bridge
order: 0.5
pitch: How your page talks to Aksa, and which page to open for what.
---

Your mini app is a web page, and the **bridge** is how it reaches Aksa: who opened it, which Action it belongs to, saving data on the device and checking in. Everything the page does outside itself goes through the bridge, and each call needs a scope you declare in your manifest.

## Aksa Bridge

- [Bridge Methods](/docs/mini-apps/bridge/bridge-methods): every method your page can call, the scope it needs and who may use it.
- [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes): what you must declare, what the person is asked, and which scopes are open today and which will need a verified developer.

## Building With The Bridge

- [Actions And Check-In](/docs/mini-apps/bridge/actions-and-check-in): how your app opens from an Action and how a check-in completes it.
- [Storage And Context](/docs/mini-apps/bridge/storage-and-context): where your app keeps data and what it can learn about where it was opened.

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

## Bridge Version & Errors

Every manifest targets `bridge.version: 1` (check at runtime with [bridge.version](/docs/mini-apps/bridge/bridge-version)). Every failure the bridge can return is in [Error Codes](/docs/mini-apps/reference/error-codes).
