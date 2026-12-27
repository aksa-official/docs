---
title: Build & Ship A Mini App End To End
tab: examples
group: Agent Recipes
order: 29
pitch: Complete MCP workflow from create_mini_app through upload_mini_app_bundle, check_mini_app_live, and submit_mini_app_for_review.
---

This recipe walks through the full Mini App lifecycle over `POST https://aksaspace.com/api/mcp`. Both `create_mini_app` and `submit_mini_app_for_review` use a **two-step 409 confirmation flow** so the user explicitly approves terms and submission.

## Step 1: `create_mini_app` (409 Confirmation Flow)

First call without `confirmed`:

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "create_mini_app",
    "arguments": {
      "name": "Hydration Check",
      "description": "Track 8 glasses of water a day and check in when the goal is met.",
      "category": "health",
      "scopes": ["actions.checkin"]
    }
  }
}
```

The server returns a `409 confirmation_required` proposal containing `details.summary` and the Developer Terms version. Show `details.summary` to the user, get an explicit **yes**, then resend with `"confirmed": true`:

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "create_mini_app",
    "arguments": {
      "name": "Hydration Check",
      "description": "Track 8 glasses of water a day and check in when the goal is met.",
      "category": "health",
      "scopes": ["actions.checkin"],
      "confirmed": true
    }
  }
}
```

Expected result includes `appId` and `studioUrl` (`https://aksaspace.com/developers/apps#apps/<appId>`). Always share `studioUrl` with the user.

## Step 2: `upload_mini_app_bundle`

Upload a validated single-file `index.html` and `manifest.json` using only open scopes (`actions.checkin`, `calendar.write`):

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "upload_mini_app_bundle",
    "arguments": {
      "appId": "hydration-check",
      "changelog": "Initial release with daily counter and check-in.",
      "manifest": {
        "manifestVersion": 1,
        "id": "hydration-check",
        "name": "Hydration Check",
        "version": "1.0.0",
        "author": "Aksa Developer",
        "description": "Track 8 glasses of water a day and check in when the goal is met.",
        "category": "health",
        "entry": "index.html",
        "ageRating": 4,
        "bridge": {
          "version": 1,
          "scopes": ["actions.checkin"],
          "methods": ["actions.checkIn", "context.get", "storage.get", "storage.set"]
        },
        "action": { "title": "Drink 8 glasses of water", "minMinutes": 1, "proof": "mini_app" },
        "data": { "network": "none" }
      },
      "html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>Hydration Check</title></head><body><h1>Hydration Check</h1><button id=\"done\">Check In</button><script>document.getElementById('done').addEventListener('click',function(){if(window.aksa){window.aksa.request({method:'context.get'}).then(function(c){return window.aksa.request({method:'actions.checkIn',params:{actionId:c.actionId,summary:'8 glasses done'}});});}});</script></body></html>"
    }
  }
}
```

## Step 3: `check_mini_app_live`

Run diagnostics before and after publishing to confirm readiness, manifest health, and serve status:

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "check_mini_app_live",
    "arguments": {
      "appId": "hydration-check"
    }
  }
}
```

## Step 4: `submit_mini_app_for_review` (409 Confirmation Flow)

Call without `confirmed` first to receive the review proposal (`publicCatalog` defaults to `false`):

```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "submit_mini_app_for_review",
    "arguments": {
      "appId": "hydration-check",
      "version": "1.0.0",
      "changelog": "Initial release with daily counter and check-in.",
      "publicCatalog": false
    }
  }
}
```

After the user confirms `details.summary`, resend with `"confirmed": true`:

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "submit_mini_app_for_review",
    "arguments": {
      "appId": "hydration-check",
      "version": "1.0.0",
      "changelog": "Initial release with daily counter and check-in.",
      "publicCatalog": false,
      "confirmed": true
    }
  }
}
```

### Expected Result

```json
{
  "ok": true,
  "appId": "hydration-check",
  "name": "Hydration Check",
  "status": "in_review",
  "studioUrl": "https://aksaspace.com/developers/apps#apps/hydration-check",
  "publicCatalog": false
}
```

Once approved and live, `get_mini_app` and `check_mini_app_live` return `liveUrl` (`https://apps.aksaspace.com/app/hydration-check`).
