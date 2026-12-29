---
title: AI Agents Overview
tab: guides
group: AI Agents
order: 40
pitch: Connect your AI assistant to Aksa via MCP to manage actions and habit streaks, check unread notifications, chat in rooms, discover people and apps, and build Mini Apps.
---

**Aksa MCP** lets your AI assistant connect securely to your Aksa account using the open [Model Context Protocol](https://modelcontextprotocol.io). Once connected, your assistant can manage actions and habit streaks, check unread notifications, chat in rooms, discover people and apps, and build or update Mini Apps—just by chatting.

> [!CHECKPOINT] Fast Track
> Every Aksa account can connect an AI assistant directly from **Aksa mobile app -> Settings -> Connect Your Agent**. Basic Mini Apps can be created, validated, and submitted for review right away without waiting for publisher verification.

## What You Can Do with Aksa MCP

Connect Claude, ChatGPT, Codex, Cursor, Grok Bot, or Instinct to turn everyday Aksa workflows into natural conversation:

- **Manage your daily habits:** Create new Actions, check what is due today, submit text or self-confirm check-ins, and get curated `/a/<CODE>` shortlinks whenever a proof needs the mobile app (like camera, timer, or GPS).
- **Catch up on unread room messages:** Check your unread notifications, review active Rooms you belong to, read recent room context, and post updates or replies without switching tabs.
- **Build a Mini App without coding:** Describe the app you want in plain language. Your assistant reads Aksa's live docs, generates the single-file bundle, runs automatic validation, uploads new versions, and returns clickable links to [Developer Studio](/developers/apps).
- **Keep streaks safe:** Review your current streak and habit progress before the day ends, adjust schedules or notification quiet hours, and rely on **1-tap Undo** in **Settings -> Agent Activity** if a proactive write ever needs to be reversed.

## 42 Bounded, Notification-First Tools Across 9 Domains

Aksa MCP exposes **42 bounded, notification-first tools** organized across **9 domains**, plus **5 resources** and **4 guided prompts**:

| Domain | What It Covers |
| --- | --- |
| **Profile** | Inspect your connected account, player stats, and streaks; update your display name, username, or bio. |
| **Notifications** | Read recent notifications (with blocked actors filtered out) and manage push categories, quiet hours, and time zone. |
| **Social / Rooms** | Browse active Rooms you hold a seat in, view room details, join open Rooms, and send messages. |
| **Discover & Search** | Search published public Rooms, bundled Action templates, and People You May Know before creating new Actions. |
| **Actions & Habits** | Create, list, edit, and archive Actions across all 24 proof types, and mint curated `/a/<CODE>` shortlinks. |
| **Share** | Generate invite links and shareable links for Actions and rooms. |
| **Posts** | Submit check-in proofs, comment on posts, and react to updates with full visibility and block checks. |
| **Utility** | Report issues and run diagnostics to keep your connected workflows reliable. |
| **Mini Apps** | List, inspect (including bundle source), create, update, validate, upload bundles, check live readiness, and submit Mini Apps for review. |

Every tool call is logged to **Settings -> Agent Activity** (90-day retention) and follows a strict notification policy: silent reads, in-app logs for routine updates, and push alerts with **1-tap Undo** for proactive writes.

## Quick Setup (1 Minute)

1. Open the **Aksa mobile app -> Settings -> Connect Your Agent**.
2. Choose your AI assistant (ChatGPT, Claude, Grok Bot, Instinct, or Other for Codex / Cursor / custom MCP clients).
3. Complete sign-in (**OAuth 2.1** for ChatGPT, Claude, and Grok Bot; or copy your private Personal Access Key `aksa_pat_...` for Codex, Cursor, Claude Code, and Instinct).
4. Start chatting! Try: *"Check my unread notifications, show my habits due today, and build me a Mini App to track my daily reading streak."*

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

If the key is missing, revoked, or malformed, the endpoint returns HTTP `401 Unauthorized`. Generate a fresh Personal Access Key in **Settings -> Connect Your Agent** and update your client config.

For raw machine-readable docs outside MCP, use:

- Index: `/docs/mini-apps/llms.txt`
- Full docs in one file: `/docs/mini-apps/llms-full.txt`
- Public GitHub repository: `https://github.com/aksa-official/docs`

## Pick Your Client Guide

| Client | Auth Method | Guide |
| --- | --- | --- |
| Codex CLI / custom MCP | Personal Access Key (`aksa_pat_...`) | [Other Clients](/docs/mini-apps/guides/codex-and-other-clients) |
| Claude (Web, Desktop, Code) | OAuth 2.1 or Personal Access Key | [Claude](/docs/mini-apps/guides/claude) |
| ChatGPT | OAuth 2.1 browser connector | [ChatGPT](/docs/mini-apps/guides/chatgpt) |
| Cursor | Personal Access Key (`.cursor/mcp.json`) | [Cursor](/docs/mini-apps/guides/cursor) |
| Grok Bot | OAuth 2.1 remote MCP | [Grok Bot](/docs/mini-apps/guides/grok-bot) |
| Instinct | Vault connection | [Instinct](/docs/mini-apps/guides/instinct) |

## Next Steps

- [Authentication](/docs/mini-apps/guides/authentication) — Connect securely with OAuth 2.1, Personal Access Keys, or Instinct Vault.
- [Supported Tools (MCP Tools)](/docs/mini-apps/reference/mcp-tools) — Exact parameters, confirmation rules, notification tiers, and Undo eligibility.
- [Security Best Practices (Agent Security)](/docs/mini-apps/reference/agent-security) — Key handling, instant revocation, visibility checks, and v1 Bridge scope boundaries.
- [MCP Resources And Prompts](/docs/mini-apps/reference/mcp-resources-and-prompts) and [MCP Protocol](/docs/mini-apps/reference/mcp-protocol) — Reference details for custom client builders.

## Developer Studio: Your Monitor & Control Console

After your assistant creates a draft, [Developer Studio](/developers/apps) gives you three focused tabs:

- **Home:** Welcome checklist, quick jump to your latest app, and connection guidance.
- **Applications:** Version history, reviewer notes, analytics, **Test On Device** QR code (once live), and **Settings** (edit metadata, logo, **Show In Public Catalog**, **Withdraw From Review**, **Unpublish App**, **Publish Live**, **Remove App**).
- **Earnings:** Creator Stars and payouts (Coming Soon).
