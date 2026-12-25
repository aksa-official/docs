---
title: AI Agents Overview
tab: guides
group: AI Agents
order: 40
pitch: Connect ChatGPT, Claude, Grok Bot, Cursor or any MCP client to your Aksa account.
---

Aksa publishes a remote MCP server so an AI agent can read your profile, list and create Actions, check in, publish posts, and send a problem report. The agent talks to Aksa over Streamable HTTP with JSON-RPC 2.0. You stay in control: every call runs as you, and you can revoke access at any time.

| | |
|---|---|
| MCP URL | `https://aksaspace.com/api/mcp` |
| Transport | Streamable HTTP, JSON-RPC 2.0, `POST` only |
| Auth | OAuth 2.1 (1-click) or a Personal Access Key (`aksa_pat_...`) |
| Tools | Eight tools: profile, Actions, posts, and problem reports |

## Start Here

- [Authentication](/docs/mini-apps/guides/authentication): OAuth 2.1 for ChatGPT, Claude and Grok Bot, or a Personal Access Key for Cursor, Codex and scripts.
- [Grok Bot](/docs/mini-apps/guides/grok-bot): add Aksa as a custom MCP connector.
- [ChatGPT](/docs/mini-apps/guides/chatgpt): Apps / Developer Mode custom MCP connector.
- [Claude](/docs/mini-apps/guides/claude): Claude.ai custom connector, Claude Desktop, and Claude Code.
- [Cursor](/docs/mini-apps/guides/cursor): `.cursor/mcp.json` with a Personal Access Key.
- [Codex And Other Clients](/docs/mini-apps/guides/codex-and-other-clients): Codex, generic Streamable HTTP clients, and a `curl` smoke test.

## What An Agent Can Do

The server offers eight tools. Reads stay quiet. Writes change your Aksa account.

| Tool | What it does |
|---|---|
| [`get_me`](/docs/mini-apps/reference/get-me) | Your Aksa profile and streak. Read-only. |
| [`list_actions`](/docs/mini-apps/reference/list-actions) | Your standalone Actions, with status and proof family. Read-only. |
| [`create_action`](/docs/mini-apps/reference/create-action) | Create a new Action. |
| [`check_in_action`](/docs/mini-apps/reference/check-in-action) | Log activity on an Action. |
| [`complete_action`](/docs/mini-apps/reference/complete-action) | Mark a text or confirm Action done. Photo, timer and GPS proofs stay in the Aksa app. |
| [`create_post`](/docs/mini-apps/reference/create-post) | Publish a post. |
| [`list_posts`](/docs/mini-apps/reference/list-posts) | Recent posts. Read-only. |
| [`report_problem`](/docs/mini-apps/reference/report-problem) | Send a bug report or feedback to Aksa. |

The full contract is in [MCP Tools](/docs/mini-apps/reference/mcp-tools). Protocol details are in [MCP Protocol](/docs/mini-apps/reference/mcp-protocol).

## Quickstart

1. Open Aksa on your phone. Go to **Settings › Account › Agent Keys**.
2. Tap **Generate Key**, then **Copy Key**. The raw `aksa_pat_...` value is shown once.
3. Point your client at `https://aksaspace.com/api/mcp` and send `Authorization: Bearer aksa_pat_...`.
4. Ask the agent: “Who am I on Aksa?” It should call `get_me`.

ChatGPT, Claude and Grok Bot can skip the key and sign in with OAuth. See [Authentication](/docs/mini-apps/guides/authentication).

## Try These Prompts

- “Pin a daily 20-minute reading action in Aksa.”
- “Check in on my workout action.”
- “Report a bug with link previews.”
- “Show my recent Aksa posts.”
- “Mark my reading Action done with the note: finished chapter 4.”

## Keep Keys Private

Never paste a Personal Access Key into a chat, a public repo, or a screenshot. Store it in the client’s secret storage. If a key leaks, revoke it in **Settings › Account › Agent Keys** and generate a new one. See [Agent Security](/docs/mini-apps/reference/agent-security).
