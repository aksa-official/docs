---
title: ChatGPT
tab: guides
group: AI Agents
order: 42
pitch: Connect ChatGPT via browser OAuth 2.1 and build Aksa Mini Apps just by chatting.
---

ChatGPT connects to Aksa MCP using browser OAuth 2.1, so you never need to copy, paste, or rotate a Personal Access Key manually. Once connected, you can design, upload, inspect, and submit Aksa Mini Apps by chatting in plain English.

| Property | Value |
| --- | --- |
| Auth method | OAuth 2.1 (browser sign-in) |
| Server URL | `https://aksaspace.com/api/mcp` |
| Token rotation | Automatic |

## Setup

1. Open the **Aksa mobile app -> Settings -> Connect Your Agent** and tap **ChatGPT**.
2. In ChatGPT Connectors, add a custom MCP server with URL:

```text
https://aksaspace.com/api/mcp
```

3. Sign in with Google on the Aksa consent page and tap **Allow**.

> [!CHECKPOINT] Verify Your Connection
> After connecting, ask ChatGPT to run `get_me` first. Confirm it returns the Aksa account you expect before creating drafts or Actions.

## Starter Prompt

```text
Check my Aksa account with get_me, then use build_mini_app to build me a clean, mobile-friendly Mini App called "Water Tracker" that counts glasses of water and lets me check in. Explain every step in plain English and ask before creating or submitting.
```

ChatGPT automatically shares clickable `studioUrl` links so you can inspect your app in [Developer Studio](/developers/apps), and once live, scan **Test On Device** on your phone.

## Disconnecting

Revoke ChatGPT anytime in **Aksa mobile app -> Settings -> Connect Your Agent -> Connected**.

## Related

- [Authentication](/docs/mini-apps/ai-agents/agents-authentication)
- [MCP Tools](/docs/mini-apps/reference/mcp-tools)
- [Agent Security](/docs/mini-apps/reference/agents-security)
