---
title: Local Testing
tab: guides
group: Development Guides
order: 4
pitch: Verify your app with your AI agent, check_mini_app_live, Test On Device, and standalone browser previews.
---

## Check With Your AI Agent First (No Coding Needed)

You do not need to run command-line tools to test an Aksa Mini App:

1. Ask your connected AI agent: *"Check if my Mini App is ready to go live."*
2. Your agent calls `upload_mini_app_bundle` (which runs the exact `checkMiniAppSubmission` validation rules) and `check_mini_app_live({ appId })` to verify bundle health, manifest fields, scopes, and serving status.
3. If anything is wrong, your agent explains the issue in plain English and fixes it automatically.

## Test On Device (QR)

Once your app is approved and live, open **Applications -> `<Your App>` -> Test On Device** in [Developer Studio](/developers/apps). Scan the QR code with your phone to launch the app inside Aksa mobile and test real touch ergonomics, light/dark appearance, and consent sheets.

The **Test On Device** tab appears only while the app is live (approved with a live version). On a local stack the link points at `localhost`, which a phone cannot open, so no QR is shown.

## Run Outside Aksa

Pages built on [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js) detect the environment automatically (`AksaMini.mode()`) and fall back to browser `localStorage` and clipboard when no host is present. You can open `index.html` directly in any desktop or mobile browser to check layout at 390 px width, light/dark themes, and state flow.

Direct `window.aksa.request` calls reject with `code: "no_host"` outside Aksa, so wrap calls cleanly as shown in [Handle Errors Gracefully](/docs/mini-apps/guides/handle-errors-gracefully).

## Edit & Re-test With Your Agent

To iterate on an existing app, ask your agent to load the current source with `get_mini_app({ appId, includeBundle: true })`, make the requested changes, bump `manifest.version`, re-upload with `upload_mini_app_bundle`, and run `check_mini_app_live({ appId })` before resubmitting.
