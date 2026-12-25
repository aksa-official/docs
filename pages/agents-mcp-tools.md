---
title: MCP Tools
tab: reference
group: AI Agents
order: 40
pitch: Every Aksa MCP tool, whether it reads or writes, and where the full contract lives.
---

The Aksa MCP server offers eight tools. A client learns them from `tools/list`. Each tool result is JSON in a text content block.

| Tool | Access | What it does |
|---|---|---|
| [`get_me`](/docs/mini-apps/reference/get-me) | Read-only | The authenticated user’s Aksa profile and streak. |
| [`list_actions`](/docs/mini-apps/reference/list-actions) | Read-only | The user’s standalone Actions, including status and proof family. |
| [`create_action`](/docs/mini-apps/reference/create-action) | Write | Create a new Action. |
| [`check_in_action`](/docs/mini-apps/reference/check-in-action) | Write | Log activity on an Action. |
| [`complete_action`](/docs/mini-apps/reference/complete-action) | Write | Mark a text or confirm Action done. Photo, timer and GPS proofs stay in the Aksa app. |
| [`create_post`](/docs/mini-apps/reference/create-post) | Write | Publish a post. |
| [`list_posts`](/docs/mini-apps/reference/list-posts) | Read-only | Recent posts. |
| [`report_problem`](/docs/mini-apps/reference/report-problem) | Write | Send a bug report or feedback to Aksa. |

## How To Call A Tool

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "get_me",
    "arguments": {}
  }
}
```

A successful call returns `result.content[0].text` as a JSON string. A refused call returns `result.isError: true` and a human-readable reason in that text. Unknown tool names return JSON-RPC error `-32602`.

## Example Prompts

- “Pin a daily 20-minute reading action in Aksa.” → `create_action`
- “Check in on my workout action.” → `list_actions`, then `check_in_action`
- “Report a bug with link previews.” → `report_problem`
- “Show my recent Aksa posts.” → `list_posts`
- “Mark my reading Action done. I finished chapter 4.” → `complete_action` if the Action accepts a text or confirm proof

## What Agents Must Not Do

- Do not mark a photo, timer, or GPS Action done. Those proofs are captured in the Aksa mobile app.
- Do not invent an `actionId`. Call `list_actions` first.
- Do not put a Personal Access Key in a tool argument, a post, or a problem report.

See [MCP Protocol](/docs/mini-apps/reference/mcp-protocol) for initialize, errors, and rate limits.
