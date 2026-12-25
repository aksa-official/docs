---
title: Grok Bot
tab: guides
group: AI Agents
order: 42
pitch: Add Aksa as a custom MCP connector in Grok Bot.
---

Grok Bot can call Aksa as a custom MCP server. You need an existing Aksa account. Prefer OAuth 2.1 so you never paste a key into the chat.

## Connect With OAuth

1. Ask your Bot: “Add Aksa as a custom MCP server at `https://aksaspace.com/api/mcp`.”
2. Open the connection’s **Authenticate** action (**Authorize** on mobile) in **Connect apps**, or follow the Bot’s Connect card.
3. Sign in on Aksa’s page. Confirm the page is Aksa, then approve the connection.
4. Return to the Bot and ask it to check the connection with `get_me`. Installing the connector alone does not sign you in.

| Setting | Value |
|---|---|
| Name | Aksa |
| MCP URL | `https://aksaspace.com/api/mcp` |
| Transport | Streamable HTTP, JSON-RPC 2.0 |
| Auth | OAuth 2.1, PKCE S256, Dynamic Client Registration |
| Discovery | `https://aksaspace.com/.well-known/oauth-protected-resource` and `https://aksaspace.com/.well-known/oauth-authorization-server` |

A team administrator may need to allow custom MCP servers first. Aksa does not need to be listed in a marketplace for a custom URL to work.

## Connect With A Personal Access Key

If OAuth is unavailable, generate a key in Aksa under **Settings › Account › Agent Keys**, then add the same MCP URL with:

```http
Authorization: Bearer aksa_pat_YOUR_KEY
```

Keep the key in the connector’s secret field. Do not paste it into the Bot chat.

## Try It

> Who am I on Aksa?

> Pin a daily 20-minute reading action in Aksa.

> Check in on my workout action.

> Report a bug with link previews.

## Disconnect

Revoke the OAuth connection in Grok Bot, or revoke the Personal Access Key in Aksa under **Settings › Account › Agent Keys**. A key and an OAuth session are separate: revoking one does not revoke the other.
