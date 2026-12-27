---
title: Grok Bot
tab: guides
group: AI Agents
order: 46
pitch: Connect Grok Bot to Aksa MCP over OAuth 2.1 to build Mini Apps and check in on your Actions.
---

Grok Bot supports browser OAuth 2.1 with Aksa MCP, so you do not need to manage a Personal Access Key manually.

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

Every `create_action` runs in 1 step with 1-tap Undo in **Agent Activity**. Sensitive operations like `create_mini_app`, `submit_mini_app_for_review`, `archive_action`, `join_room`, and `leave_room` always ask for your explicit yes first (`409 confirmation_required`).
