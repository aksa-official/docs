---
title: Build & Ship A Mini App End To End
tab: examples
group: Agent Recipes
order: 29
pitch: Complete MCP workflow from create_mini_app through upload_mini_app_bundle, check_mini_app_live, and submit_mini_app_for_review.
---

Shipping a Mini App takes four Aksa MCP tool calls: **create** the app, **upload** a bundle, **check** that it is ready, and **submit** it for review. This recipe shows the exact JSON-RPC 2.0 request and response for every step, so you can follow along with any connected agent (ChatGPT, Claude, Codex, Cursor) or run the calls yourself with `curl`. Two of the four steps pause for an explicit **yes** before anything is written—the server enforces this by returning `409 confirmation_required` on the first call. JSON-RPC is simply the request-and-reply envelope format the server speaks; your agent handles it automatically.

## The Four Steps At A Glance

| Step | Tool | What it does | Pauses for your confirmation? |
|---|---|---|---|
| 1 | `create_mini_app` | Registers the app and returns a `studioUrl`. | Yes — `409 confirmation_required`, includes Developer Terms acknowledgement. |
| 2 | `upload_mini_app_bundle` | Validates and saves a draft bundle (`manifest` + single-file `index.html`). | No — direct mutation with a Tier 2 in-app notification. |
| 3 | `check_mini_app_live` | Read-only readiness diagnostics. | No. |
| 4 | `submit_mini_app_for_review` | Sends a version to human review. | Yes — `409 confirmation_required`; `publicCatalog` defaults to `false`. |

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

The server does not create anything yet. It returns a structured proposal that your client surfaces as text inside `result.content`:

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "isError": true,
    "content": [
      {
        "type": "text",
        "text": "{\"ok\":false,\"status\":409,\"code\":\"confirmation_required\",\"summary\":\"Create Mini App 'Hydration Check'? This call also acknowledges the current Developer Terms.\"}"
      }
    ]
  }
}
```

Show the summary (including the Developer Terms text) to the person, get an explicit **yes**, then resend with `"confirmed": true`:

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

The result includes `appId` and a clickable `studioUrl`:

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "result": {
    "content": [
      {
        "type": "text",
        "text": "{\"ok\":true,\"appId\":\"hydration-check\",\"studioUrl\":\"https://aksaspace.com/developers/apps#apps/hydration-check\"}"
      }
    ]
  }
}
```

> [!NOTE] Always Share `studioUrl`
> The `studioUrl` opens the app in Developer Studio. Share it at every step so the person can see exactly what their agent changed—this is required behavior for every agent workflow.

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

The upload runs automatic validation—manifest shape, allowed scopes, bundle size, and content-security rules—and reports any problems:

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "result": {
    "content": [
      {
        "type": "text",
        "text": "{\"ok\":true,\"appId\":\"hydration-check\",\"version\":\"1.0.0\",\"checks\":{\"errors\":[],\"warnings\":[]}}"
      }
    ]
  }
}
```

> [!WARNING] Only Open v1 Scopes Are Allowed
> Declare only `actions.checkin` and `calendar.write` in the bundle manifest. Bundles that use reserved scopes (such as `camera`, `location`, or `health`) are rejected by the upload validation, and submissions that declare them are rejected in review. See [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes).

> [!TIP] Fix `checks.errors` Before Submitting
> `checks.errors` block approval, while `checks.warnings` are advisory. Ask your agent to re-upload after fixing every error so the reviewer sees a clean run.

## Step 3: `check_mini_app_live`

Run read-only diagnostics on the app. The check inspects registry status, bundle checks, age rating, and canonical links, and can be run before **or** after submitting:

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

Treat any reported failure the same way as `checks.errors` above: fix, bump `manifest.version`, and re-upload.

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

After the user confirms the summary, resend with `"confirmed": true`:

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
  "jsonrpc": "2.0",
  "id": 6,
  "result": {
    "content": [
      {
        "type": "text",
        "text": "{\"ok\":true,\"appId\":\"hydration-check\",\"name\":\"Hydration Check\",\"status\":\"in_review\",\"studioUrl\":\"https://aksaspace.com/developers/apps#apps/hydration-check\",\"publicCatalog\":false}"
      }
    ]
  }
}
```

> [!CHECKPOINT] Before You Submit
> - The bundle declares only open v1 scopes and `ageRating` is a whole number.
> - `manifest.version` was bumped for this upload.
> - The person explicitly approved the submission summary—never send `confirmed: true` on their behalf without asking.

Once approved and live, `get_mini_app` and `check_mini_app_live` return `liveUrl` (`https://apps.aksaspace.com/app/hydration-check`).

## Tool Parameters At A Glance

| Tool | Required | Optional | Confirmation |
|---|---|---|---|
| `create_mini_app` | `name` (1–30 chars) | `description`, `category`, `tags`, `scopes`, `confirmed` | `409 confirmation_required` |
| `upload_mini_app_bundle` | `appId`, `manifest`, `html` | `changelog` | None |
| `check_mini_app_live` | `appId` | — | None (read-only) |
| `submit_mini_app_for_review` | `appId` | `version`, `changelog`, `publicCatalog` (default `false`), `confirmed` | `409 confirmation_required` |

## See Also

- [Build Your First App](/docs/mini-apps/guides/build-your-first-app) — the guided walkthrough for your very first app.
- [Review And Publishing](/docs/mini-apps/guides/review-and-publishing) — what reviewers check and the submission lifecycle.
- [MCP Tools](/docs/mini-apps/reference/mcp-tools) — the complete catalog of all 42 Aksa MCP tools.
- [MCP Protocol](/docs/mini-apps/reference/mcp-protocol) — envelopes, confirmation handshake, errors, and rate limits.
- [Authentication](/docs/mini-apps/ai-agents/agents-authentication) — Personal Access Keys and OAuth 2.1 for agents.
