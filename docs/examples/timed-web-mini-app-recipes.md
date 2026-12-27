---
title: Timed Web & Mini App Recipes
tab: examples
group: Agent Recipes
order: 26
pitch: Executable JSON-RPC recipes for timed web articles (1-30 min) and Mini App sessions.
---

Both `web` and `mini_app` launch an in-app timed experience inside the Aksa mobile app (`completionMode: "app_required"`). Calling `submit` always returns `app_submission_required` with a curated `shortUrl`.

- **Endpoint:** `POST https://aksaspace.com/api/mcp`
- **Direct MCP submit:** None (always app handoff)
- **URL rules:** `webUrl` must be `https://` (`webMinutes`: `1` to `30`). For `mini_app`, pass `miniAppId` and Aksa builds `https://apps.aksaspace.com/app/<miniAppId>`.

## `web` — Timed Article Reading (1–30 Minutes)

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Read engineering essay",
      "proofType": "web",
      "webUrl": "https://aksaspace.com/docs/mini-apps",
      "webMinutes": 5,
      "webTitle": "Aksa Developer Docs",
      "cadence": "daily"
    }
  }
}
```

### Expected Handoff On `submit`

```json
{
  "ok": false,
  "code": "app_submission_required",
  "requiresApp": true,
  "actionId": "act_mcp_example_web",
  "proofType": "web",
  "proofFamily": "submit",
  "webUrl": "https://aksaspace.com/docs/mini-apps",
  "webMinutes": 5,
  "shortUrl": "https://aksaspace.com/a/READWEB5",
  "instruction": "Share https://aksaspace.com/a/READWEB5 with the user so they can open and complete this 5-min Timed article reading in Aksa."
}
```

## `mini_app` — In-App Mini App Session

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Complete daily focus session",
      "proofType": "mini_app",
      "miniAppId": "focus-timer",
      "webMinutes": 10,
      "webTitle": "Focus Timer",
      "cadence": "daily"
    }
  }
}
```

### Expected Handoff On `submit`

```json
{
  "ok": false,
  "code": "app_submission_required",
  "requiresApp": true,
  "actionId": "act_mcp_example_miniapp",
  "proofType": "mini_app",
  "proofFamily": "submit",
  "miniAppId": "focus-timer",
  "webUrl": "https://apps.aksaspace.com/app/focus-timer",
  "webMinutes": 10,
  "shortUrl": "https://aksaspace.com/a/MINITMR2",
  "instruction": "Share https://aksaspace.com/a/MINITMR2 with the user so they can open and complete this 10-min Mini App session in Aksa."
}
```

To fetch the handoff link later without calling `submit`, use `get_action_link` with `{ "actionId": "..." }`. `create_action` supports 1-tap Undo in Agent Activity.
