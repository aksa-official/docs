---
title: AI Agents Overview
tab: guides
group: AI Agents
order: 40
pitch: Connect Codex, Claude, ChatGPT, Cursor, Grok Bot, or Instinct to build Mini Apps and manage Aksa just by chatting.
---

Connecting an AI agent to **Aksa MCP** is the fastest way to build, check, upload, and publish Aksa Mini Apps with zero manual boilerplate. Your agent reads Aksa's live docs over MCP, writes the single-file bundle, runs automatic validation, and returns clickable links to [Developer Studio](/developers/apps).

> [!CHECKPOINT] Fast Track
> Every Aksa account can connect an AI agent directly from **Aksa mobile app -> Settings -> Connect Your Agent**. Basic Mini Apps can be created, validated, and submitted for review right away without waiting for publisher verification.

## Quick Setup (1 Minute)

1. Open the **Aksa mobile app -> Settings -> Connect Your Agent**.
2. Choose your AI agent (ChatGPT, Claude, Grok Bot, Instinct, or Other for Codex / Cursor / custom MCP clients).
3. Complete sign-in (OAuth 2.1 for ChatGPT, Claude, and Grok Bot; or copy your private Personal Access Key `aksa_pat_...` for Codex, Cursor, Claude Code, and Instinct).
4. Start chatting! Ask: *"Build me an Aksa Mini App that tracks my daily reading streak."*

## MCP Server Endpoint

```text
https://aksaspace.com/api/mcp
```

Verify your Personal Access Key with a quick `tools/call` smoke test against `get_me`:

```bash
curl -sS https://aksaspace.com/api/mcp \
  -H "Authorization: Bearer aksa_pat_your_key_here" \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": { "name": "get_me", "arguments": {} }
  }'
```

A valid key returns HTTP `200` with a JSON-RPC result envelope:

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "content": [
      {
        "type": "text",
        "text": "{\"uid\":\"usr_9k2mPq7\",\"username\":\"alya\",\"displayName\":\"Alya Rahman\"}"
      }
    ]
  }
}
```

If the key is missing, revoked, or malformed, the endpoint returns HTTP `401 Unauthorized`:

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "error": {
    "code": -32001,
    "message": "Invalid or expired Personal Access Key"
  }
}
```

> [!TIP] Rotating Keys
> If you get `401`, generate a fresh Personal Access Key in **Settings -> Connect Your Agent** and update your client config. See [Authentication](/docs/mini-apps/guides/authentication) for token scopes and revocation.

For raw machine-readable docs outside MCP, use:

- Index: `/docs/mini-apps/llms.txt`
- Full docs in one file: `/docs/mini-apps/llms-full.txt`
- Public GitHub repository: `https://github.com/aksa-official/docs`

## Pick Your Client Guide

| Client | Auth Method | Guide |
|---|---|---|
| Codex CLI / custom MCP | Personal Access Key (`aksa_pat_...`) | [Other Clients](/docs/mini-apps/guides/codex-and-other-clients) |
| Claude (Web, Desktop, Code) | OAuth 2.1 or Personal Access Key | [Claude](/docs/mini-apps/guides/claude) |
| ChatGPT | OAuth 2.1 browser connector | [ChatGPT](/docs/mini-apps/guides/chatgpt) |
| Cursor | Personal Access Key (`.cursor/mcp.json`) | [Cursor](/docs/mini-apps/guides/cursor) |
| Grok Bot | OAuth 2.1 remote MCP | [Grok Bot](/docs/mini-apps/guides/grok-bot) |
| Instinct | Vault connection | [Instinct](/docs/mini-apps/guides/instinct) |

See [Authentication](/docs/mini-apps/guides/authentication) for a side-by-side comparison of OAuth 2.1, Personal Access Keys, and Vault tokens.

## What Your Agent Can Do

Aksa MCP exposes **31 tools**, **5 resources**, and **4 guided prompts**:

- **Build & manage Mini Apps (8 tools):** `list_my_mini_apps`, `get_mini_app` (supports `includeBundle: true` and `version`), `get_mini_app_analytics`, `check_mini_app_live`, `create_mini_app`, `update_mini_app`, `upload_mini_app_bundle`, `submit_mini_app_for_review`.
- **Track Actions & proofs (all 24 proof types):** `create_action` (1-step proactive, protected by 1-tap Undo, returns `/a/<CODE>` shortlink), `get_action_link` (mints curated `https://aksaspace.com/a/<CODE>` shortlink), `list_actions`, `edit_action`, `archive_action`, `submit` (with or without `actionId`; returns `app_submission_required` + `shortUrl` for app-required proofs), `list_posts`.
- **Discover, Rooms & social:** `discover`, `list_rooms`, `get_room`, `join_room`, `leave_room`, `send_room_message`, `comment_post`, `react_post`.
- **Account & settings:** `get_me`, `get_profile`, `update_profile`, `list_notifications`, `get_notification_settings`, `update_notification_settings`, `get_invite_link`, `report_problem`.

See [MCP Tools](/docs/mini-apps/reference/mcp-tools), [MCP Resources And Prompts](/docs/mini-apps/reference/mcp-resources-and-prompts), [MCP Protocol](/docs/mini-apps/reference/mcp-protocol), and [Agent Security](/docs/mini-apps/reference/agent-security) for the full contract.

## Developer Studio: Your Monitor & Control Console

After your agent creates a draft, [Developer Studio](/developers/apps) gives you three focused tabs:

- **Home:** Welcome checklist, quick jump to your latest app, and connection guidance.
- **Applications:** Version history, reviewer notes, analytics, **Test On Device** QR code (once live), and **Settings** (edit metadata, logo, **Show In Public Catalog**, **Withdraw From Review**, **Unpublish App**, **Publish Live**, **Remove App**).
- **Earnings:** Creator Stars and payouts (Coming Soon).
