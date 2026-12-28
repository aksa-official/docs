---
title: Local Testing
tab: guides
group: Development Guides
order: 4
pitch: Verify your app with your AI agent, check_mini_app_live, Test On Device, and standalone browser previews.
---

Think of testing like a dress rehearsal before opening day: you check that your mini app loads cleanly, follows Aksa rules, and feels right on a phone screen before real users see it. You can verify your mini app locally before submitting — either through your connected AI agent, in a regular browser using standalone fallbacks, or directly on your phone via **Test On Device** once live.

| Testing Mode | Best For | Requires Live Listing? |
| --- | --- | --- |
| AI agent check (`check_mini_app_live`) | Validating manifest, scopes, bundle size, and serving health | No |
| Standalone browser preview (`aksa-mini.js`) | Checking layout at 390 px, themes, and local state transitions | No |
| Test On Device (QR) | Real touch ergonomics, native consent sheets, and mobile WebView | Yes |

## 1. Check With Your AI Agent First

You do not need command-line tools to validate a bundle:

1. Ask your connected AI agent: *"Check if my Mini App is ready to go live."*
2. Your agent calls `upload_mini_app_bundle` (running the exact `checkMiniAppSubmission` validation rules) and `check_mini_app_live` to verify bundle health, manifest fields, scopes, and serving status.

Request:

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "tools/call",
  "params": {
    "name": "check_mini_app_live",
    "arguments": {
      "appId": "app_daily_steps"
    }
  }
}
```

Response:

```json
{
  "ok": true,
  "status": "ready",
  "bundleBytes": 18432,
  "errors": [],
  "warnings": []
}
```

3. If any check fails, your agent explains the error in plain English and updates the bundle for you.

## 2. Run Outside Aksa (Browser Preview)

Pages built on [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js) detect the runtime automatically with `AksaMini.mode()` and fall back to browser `localStorage` and clipboard when no native host is present:

```js
const mode = AksaMini.mode(); // "host" inside Aksa, "standalone" in a browser
if (mode === "standalone") {
  console.info("Preview mode: Bridge calls use local fallbacks.");
}
```

Open `index.html` in any desktop or mobile browser to verify layout at **390 px** width, light/dark themes, and interactive state. Direct `window.aksa.request` calls reject with `code: "no_host"` outside Aksa, so wrap them as shown in [Handle Errors Gracefully](/docs/mini-apps/guides/handle-errors-gracefully).

## 3. Test On Device (QR)

Once your app is approved and live, open **Applications -> `<Your App>` -> Test On Device** in [Developer Studio](/developers/apps). Scan the QR code with your phone to launch the app inside Aksa mobile and test real touch ergonomics, light/dark appearance, and consent sheets.

> [!NOTE] When Test On Device Appears
> The **Test On Device** tab appears only while the app is live (approved with a live version). On a local stack the link points at `localhost`, which a phone cannot reach, so no QR is shown.

## 4. Edit & Re-test

To iterate on an existing app, ask your agent to load the current source with `get_mini_app({ appId, includeBundle: true })`, apply your changes, bump `manifest.version`, re-upload with `upload_mini_app_bundle`, and run `check_mini_app_live({ appId })` before resubmitting.

> [!TIP] Test Both Color Modes Early
> Toggle light and dark themes in browser preview before uploading. Hardcoded hex colors that look fine on light backgrounds often fail contrast checks in Aksa dark mode.

> [!CHECKPOINT] Ready For Review?
> Before submitting, confirm the app renders cleanly at 390 px width, handles `no_host` / `4001` / `4200` gracefully, and passes `check_mini_app_live`.

See also [Automatic Checks](/docs/mini-apps/reference/automatic-checks), [Debugging And Troubleshooting](/docs/mini-apps/guides/debugging-and-troubleshooting), and [Review And Publishing](/docs/mini-apps/guides/review-and-publishing).
