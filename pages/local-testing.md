---
title: Local Testing
tab: guides
group: Development Guides
order: 4
pitch: Check, simulate, debug and test your app before it goes anywhere near review.
---

You do not need to wait for review to verify your app. Four built-in tools in the [Developer Studio](/developers/apps) cover every layer, plus standalone browser testing.

## App Checker

Open the **App Checker** tab (`#checker`) to load an existing submitted bundle or paste/upload a local `manifest.json` and `index.html`. It runs the exact `checkMiniAppSubmission` validation the server enforces on submit—bundle size, manifest fields, blocked payment/ad SDKs, CSP issues, and undeclared scopes—and links any failure straight to the rule page. Once clean, send the draft directly to **Simulator** or **Submit App**. See [Automatic Checks](/docs/mini-apps/reference/automatic-checks).

## Simulator

Open the **Simulator** tab (`#simulator`) to run a submitted version or local draft inside an **iPhone 15 / iPhone 15 Pro Max** frame with Light/Dark switching and the real host CSP.

- **Bridge Inspector:** Logs every `window.aksa.request` call, parameter payload, response, and any CSP/network violation in real time.
- **Scope Permission Toggles:** Flip declared scopes between granted and denied/unavailable right inside the Simulator without editing `manifest.json`, so you can verify your `4001` and `4200` fallback paths.

> [!NOTE] Simulator Is Not A Device
> The Simulator proves your Bridge calls, fallbacks, and CSP compliance. Always verify phone layout, safe-area behavior, and native prompts on a real phone before publishing.

## Live Debugger

Open the **Live Debugger** tab (`#debugger`) and enter an app ID or `https://aksaspace.com/app/<id>` link. It inspects live registry visibility, online/offline serving state, active version, age rating, and universal-link readiness.

## Test On Device (QR)

Once your app is approved and live, **Applications -> `<Your App>` -> Test On Device** shows a QR code and link: scan it with your phone to launch the app inside Aksa mobile and test real touch ergonomics and consent sheets. The tab is hidden until then (In Review, rejected, unpublished, suspended or removed apps cannot be opened by a phone), so use **Open In Simulator** before approval. On a local stack the link points at `localhost`, which a phone cannot open, so no QR is shown.

## Run Outside Aksa

Pages built on [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js) detect the environment automatically (`AksaMini.mode()`) and fall back to browser `localStorage` and clipboard when no host is present, so you can open `index.html` directly in a browser while building layout and logic. Pages calling `window.aksa.request` directly need the Simulator or Aksa on a phone.
