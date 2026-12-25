---
title: ChatGPT
tab: guides
group: AI Agents
order: 43
pitch: Connect ChatGPT to Aksa with a custom MCP connector and OAuth 2.1.
---

ChatGPT connects to Aksa as a custom MCP app. Use Apps / Developer Mode, add the remote MCP URL, and sign in with OAuth 2.1. You need an existing Aksa account.

## Add The Connector

1. In ChatGPT, open **Settings**, then **Apps** (or **Connectors**), and turn on **Developer Mode** if your plan requires it.
2. Choose **Create** or **Add custom connector**.
3. Set the MCP server URL to `https://aksaspace.com/api/mcp`.
4. Leave authentication on OAuth. ChatGPT discovers Aksa from:
   - `https://aksaspace.com/.well-known/oauth-protected-resource`
   - `https://aksaspace.com/.well-known/oauth-authorization-server`
5. Save, then choose **Connect**. Sign in on Aksa’s page with PKCE. Approve the requested access.
6. Start a new chat, enable the Aksa app, and ask: “Who am I on Aksa?”

| Setting | Value |
|---|---|
| Name | Aksa |
| MCP URL | `https://aksaspace.com/api/mcp` |
| Transport | Streamable HTTP |
| Auth | OAuth 2.1, PKCE S256, Dynamic Client Registration |

Never paste an Aksa password, SMS code, or Personal Access Key into the ChatGPT chat. Sign-in happens on Aksa’s page.

## If ChatGPT Asks For A Token

Some ChatGPT setups cannot complete OAuth. In that case, generate a Personal Access Key in Aksa (**Settings › Account › Agent Keys**) and put it in the connector’s authorization header if the UI offers one:

```http
Authorization: Bearer aksa_pat_YOUR_KEY
```

If the ChatGPT UI has no header field, use [Codex](/docs/mini-apps/guides/codex-and-other-clients) or [Cursor](/docs/mini-apps/guides/cursor) with a key instead.

## Try It

> Pin a daily 20-minute reading action in Aksa.

> List my open Actions and tell me which ones I already checked in today.

> Check in on my workout action.

> Report a bug with link previews.

ChatGPT should call `create_action`, `list_actions`, `check_in_action`, and `report_problem`. Photo, timer and GPS Actions still have to be completed in the Aksa app. See [`complete_action`](/docs/mini-apps/reference/complete-action).

## Disconnect

In ChatGPT, open the Aksa app and disconnect it. If you used a Personal Access Key, also revoke that key in Aksa.
