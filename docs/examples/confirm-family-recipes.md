---
title: Confirm Family Recipes
tab: examples
group: Agent Recipes
order: 21
pitch: Executable JSON-RPC recipes for self_confirm, friend_confirm, and call proof types.
---

The **confirm** family covers habits that no gadget can verify, so honesty is the proof: a simple yes/no promise to yourself (`self_confirm`), a friend who taps to confirm you showed up (`friend_confirm`), and a scheduled accountability call (`call`). Use this family when the habit lives in a conversation, not in a sensor—your agent can create these Actions and, for `self_confirm`, record the proof directly over MCP without asking the person to open the Aksa app.

| Property | Value |
| --- | --- |
| Endpoint | `POST https://aksaspace.com/api/mcp` |
| Proof Types | `self_confirm`, `friend_confirm`, `call` |
| Completion Mode | `self_confirm`: `mcp_direct` · `friend_confirm`, `call`: `app_required` |
| Direct MCP `submit` | `self_confirm` only |
| App Handoff Required | `friend_confirm`, `call` (share the returned `shortUrl`) |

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

### Expected Response

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "ok": true,
    "actionId": "act_mcp_example_self",
    "shortUrl": "https://aksaspace.com/a/SELFCON1"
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

### Expected Response

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "result": {
    "ok": true,
    "actionId": "act_mcp_example_self",
    "postId": "post_mcp_example_self",
    "url": "https://aksaspace.com/post/post_mcp_example_self"
  }
}
```

### `create_action` Arguments

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `title` | `string` | Yes | The habit shown on the Action card, for example "No sugar after 8 PM". |
| `proofType` | `string` | Yes | Use `self_confirm`. |
| `behavior` | `string` | No | `"do"` builds toward something; `"avoid"` quits something. |
| `cadence` | `string` | No | `daily`, `weekdays`, or `weekly`. |
| `visibility` | `string` | No | `private`, `friends`, or `public`. Keep `private` while testing. |

### `submit` Arguments

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `actionId` | `string` | Yes | Returned by `create_action` or `list_actions`. |
| `caption` | `string` | Yes | Short headline shown on the activity card. |
| `note` | `string` | No | One honest sentence about how it went. |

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

Calling `submit` on a `friend_confirm` Action returns `app_submission_required`, because the friend must tap the confirmation inside the Aksa app:

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "result": {
    "ok": false,
    "code": "app_submission_required",
    "requiresApp": true,
    "actionId": "act_mcp_example_friend",
    "proofType": "friend_confirm",
    "proofFamily": "confirm",
    "shortUrl": "https://aksaspace.com/a/FRIEND23",
    "instruction": "Share https://aksaspace.com/a/FRIEND23 with the user so they can open and complete this Friend confirmation required in Aksa."
  }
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

`call` requires the Aksa mobile app (`completionMode: "app_required"`). Calling `submit` returns the same `app_submission_required` shape as `friend_confirm`, with a `shortUrl` handoff link (`https://aksaspace.com/a/<CODE>`). If you need the link later without calling `submit` again, mint it with `get_action_link({ actionId })`.

> [!NOTE] Always Share `shortUrl`
> Whenever `submit` returns `app_submission_required`, give the person the returned `shortUrl` link. The proof can only be completed in the Aksa app—there is no way to finish it from the agent.

> [!TIP] Deduplicate Before You Create
> Before calling `create_action`, benchmark against `discover({ section: "actions", query })` and check `list_actions` so you reuse an existing Action instead of creating a duplicate habit.

> [!NOTE] 1-Tap Undo
> `create_action` and direct `self_confirm` `submit` are Tier 1 (`push_and_in_app`) writes with **1-tap Undo** in **Settings -> Agent Activity**.

> [!CHECKPOINT] Before You Ship
> - Confirm you reuse an existing `actionId` from `list_actions` before creating a duplicate Action.
> - Keep `visibility: "private"` during testing until you are ready to post to a Room.
> - For `friend_confirm` and `call`, always share the returned `shortUrl` in the same reply that creates the Action.

If your agent's key was revoked or expired, every call returns JSON-RPC error `-32001` until a new key is issued—see [Agent Security](/docs/mini-apps/reference/agent-security).

See also [Choosing The Right Action Type](/docs/mini-apps/examples/choosing-the-right-action-type), [Answer Family Recipes](/docs/mini-apps/examples/answer-family-recipes), [Counter Family Recipes](/docs/mini-apps/examples/counter-family-recipes), and [MCP Tools](/docs/mini-apps/reference/mcp-tools).
