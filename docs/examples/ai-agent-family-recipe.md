---
title: AI Agent Family Recipe
tab: examples
group: Agent Recipes
order: 28
pitch: Executable JSON-RPC recipe for ai_agent proof types completed directly by a connected agent.
---

The **ai_agent** family is for Actions that a connected AI agent can finish and verify on its own—such as posting a daily engineering summary or checking a weekly report—without asking the person to open the Aksa mobile app (`completionMode: "mcp_direct"`).

| Property | Value |
| --- | --- |
| Endpoint | `POST https://aksaspace.com/api/mcp` |
| Proof Type | `ai_agent` |
| Completion Mode | `mcp_direct` |
| Direct MCP `submit` | Yes |
| App Handoff Required | No |

## Create `ai_agent` Action

### Request

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Summarize yesterday's engineering updates",
      "proofType": "ai_agent",
      "cadence": "daily",
      "visibility": "private"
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
    "actionId": "act_mcp_example_agent",
    "shortUrl": "https://aksaspace.com/a/AGENT1"
  }
}
```

## Submit Agent Proof Directly

### Request

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "submit",
    "arguments": {
      "actionId": "act_mcp_example_agent",
      "caption": "Daily engineering digest posted.",
      "note": "3 PRs merged, 0 open regressions, CI green."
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
    "actionId": "act_mcp_example_agent",
    "postId": "post_mcp_example_agent",
    "url": "https://aksaspace.com/post/post_mcp_example_agent"
  }
}
```

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `actionId` | `string` | Yes | Returned by `create_action` or `list_actions`. |
| `caption` | `string` | No | Short headline shown on the activity card. |
| `note` | `string` | No | Summary of the work your agent completed. |

> [!NOTE] 1-Tap Undo
> Both `create_action` and `submit` are Tier 1 (`push_and_in_app`) writes with **1-tap Undo** in **Settings -> Agent Activity**.

> [!CHECKPOINT] Before You Ship
> - Confirm you reuse an existing `actionId` from `list_actions` before creating a duplicate Action.
> - Keep `visibility: "private"` during testing until you are ready to post to a Room.

See also [Choosing The Right Action Type](/docs/mini-apps/examples/choosing-the-right-action-type) and [Agent Security](/docs/mini-apps/reference/agents-security).
