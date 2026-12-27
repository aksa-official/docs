---
title: Confirm Family Recipes
tab: examples
group: Agent Recipes
order: 21
pitch: Executable JSON-RPC recipes for self_confirm, friend_confirm, and call proof types.
---

The **confirm** family covers simple yes/no habits (`self_confirm`), peer-verified check-ins (`friend_confirm`), and scheduled accountability calls (`call`).

- **Endpoint:** `POST https://aksaspace.com/api/mcp`
- **Direct MCP submit:** `self_confirm` only
- **App handoff required:** `friend_confirm`, `call`

## `self_confirm` — Create & Submit Directly

### Create Action

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "No sugar after 8 PM",
      "proofType": "self_confirm",
      "behavior": "avoid",
      "cadence": "daily",
      "visibility": "public"
    }
  }
}
```

### Submit Proof (MCP Direct)

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "submit",
    "arguments": {
      "actionId": "act_mcp_example_self",
      "caption": "Skipped late-night sweets tonight.",
      "note": "Herbal tea instead."
    }
  }
}
```

### Expected Result

```json
{
  "ok": true,
  "actionId": "act_mcp_example_self",
  "postId": "post_mcp_example_self",
  "url": "https://aksaspace.com/post/post_mcp_example_self"
}
```

**Undo:** Both `create_action` and `submit` are Tier 1 (`push_and_in_app`) with 1-tap Undo in Agent Activity.

## `friend_confirm` — Create & App Handoff

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Morning gym check-in with buddy",
      "proofType": "friend_confirm",
      "behavior": "do",
      "cadence": "daily",
      "visibility": "friends"
    }
  }
}
```

Calling `submit` on a `friend_confirm` Action returns `app_submission_required`:

```json
{
  "ok": false,
  "code": "app_submission_required",
  "requiresApp": true,
  "actionId": "act_mcp_example_friend",
  "proofType": "friend_confirm",
  "proofFamily": "confirm",
  "shortUrl": "https://aksaspace.com/a/FRIEND23",
  "instruction": "Share https://aksaspace.com/a/FRIEND23 with the user so they can open and complete this Friend confirmation required in Aksa."
}
```

## `call` — Create With Meeting Link

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Weekly accountability call",
      "proofType": "call",
      "meetUrl": "https://meet.google.com/abc-defg-hij",
      "cadence": "weekly",
      "visibility": "friends"
    }
  }
}
```

`call` requires the Aksa mobile app (`completionMode: "app_required"`). Calling `submit` returns `app_submission_required` with a `shortUrl` handoff link (`https://aksaspace.com/a/<CODE>`).
