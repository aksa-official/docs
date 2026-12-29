---
title: Grok Bot
tab: guides
group: AI Agents
order: 44
pitch: Connect Grok Bot to Aksa MCP over OAuth 2.1 to build Mini Apps and check in on your Actions.
---

Grok Bot connects to Aksa MCP over browser OAuth 2.1, so you do not need to manage or rotate a Personal Access Key manually. Use it to create daily Actions, draft simple Mini Apps, and summarize Aksa notifications from chat.

| Property | Value |
| --- | --- |
| Auth method | OAuth 2.1 (browser sign-in) |
| Server URL | `https://aksaspace.com/api/mcp` |
| Confirmation gate | `409 confirmation_required` on high-impact tools |

## Setup

1. Open the **Aksa mobile app -> Settings -> Connect Your Agent** and tap **Grok Bot**.
2. Add a remote MCP server with URL:

```text
https://aksaspace.com/api/mcp
```

3. Sign in with Google on the Aksa consent page and tap **Allow**.

## What You Can Ask Grok Bot

- *"Create a daily Action for my morning walk and link it to my habit Room."*
- *"Build me a simple Aksa Mini App for counting breaths during a 2-minute break."*
- *"Check my recent notifications and summarize what needs my attention."*

Every `create_action` runs in 1 step with 1-tap Undo in **Agent Activity**. Sensitive operations like `create_mini_app`, `submit_mini_app_for_review`, `archive_action`, `create_room`, and `join_room` always ask for your explicit yes first (`409 confirmation_required`).

> [!CHECKPOINT] Review High-Impact Confirmations
> Never approve `submit_mini_app_for_review`, `archive_action`, or `create_room` until you review the summary Grok Bot presents from the `409 confirmation_required` response.

## Related

- [Authentication](/docs/mini-apps/ai-agents/agents-authentication)
- [MCP Tools](/docs/mini-apps/reference/mcp-tools)
- [Agent Security](/docs/mini-apps/reference/agents-security)
