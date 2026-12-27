---
title: ChatGPT
tab: guides
group: AI Agents
order: 44
pitch: Connect ChatGPT via browser OAuth 2.1 and build Aksa Mini Apps just by chatting.
---

ChatGPT connects to Aksa MCP using OAuth 2.1 — you never need to copy or paste a token.

## Setup

1. Open the **Aksa mobile app -> Settings -> Connect Your Agent** and tap **ChatGPT**.
2. In ChatGPT Connectors, add a custom MCP server with URL:

```text
https://aksaspace.com/api/mcp
```

3. Sign in with Google on the Aksa consent page and tap **Allow**.

## Starter Prompt

```text
Check my Aksa account with get_me, then use build_mini_app to build me a clean, mobile-friendly Mini App called "Water Tracker" that counts glasses of water and lets me check in. Explain every step in plain English and ask before creating or submitting.
```

ChatGPT automatically shares clickable `studioUrl` links so you can inspect your app in [Developer Studio](/developers/apps), and once live, scan **Test On Device** on your phone.

## Disconnecting

Revoke ChatGPT anytime in **Aksa mobile app -> Settings -> Connect Your Agent -> Connected**.
