---
title: Authentication
tab: guides
group: AI Agents
order: 41
pitch: Connect securely using OAuth 2.1, a Personal Access Key (aksa_pat_...), or Instinct Vault from the Aksa mobile app.
---

Every AI agent connection starts inside the **Aksa mobile app -> Settings -> Connect Your Agent**. Aksa supports three authentication methods depending on your client.

## 1. OAuth 2.1 Browser Sign-In (ChatGPT, Claude, Grok Bot)

OAuth clients discover Aksa automatically and never ask you to copy a key:

1. Open **Aksa mobile app -> Settings -> Connect Your Agent** and tap **ChatGPT**, **Claude**, or **Grok Bot**.
2. Add the MCP URL `https://aksaspace.com/api/mcp`.
3. The client reads `/.well-known/oauth-protected-resource` and `/.well-known/oauth-authorization-server`.
4. Sign in with Google on the Aksa consent page and tap **Allow**.

The flow uses PKCE S256, authorization codes, and rotating refresh tokens. Issued access tokens start with `aksa_oat_...`.

| Discovery / Endpoint | URL |
| --- | --- |
| Protected Resource Metadata | `https://aksaspace.com/.well-known/oauth-protected-resource` |
| MCP Path Resource Metadata | `https://aksaspace.com/.well-known/oauth-protected-resource/api/mcp` |
| Authorization Server Metadata | `https://aksaspace.com/.well-known/oauth-authorization-server` |
| Dynamic Client Registration | `POST https://aksaspace.com/api/oauth/register` |
| Authorization | `GET https://aksaspace.com/api/oauth/authorize` |
| Token | `POST https://aksaspace.com/api/oauth/token` |
| Revocation | `POST https://aksaspace.com/api/oauth/revoke` |

Unauthenticated requests to `/api/mcp` return HTTP `401` with:

```http
WWW-Authenticate: Bearer resource_metadata="https://aksaspace.com/.well-known/oauth-protected-resource"
```

## 2. Personal Access Key (`aksa_pat_...`)

Use a Personal Access Key for Codex, Cursor, Claude Code (with header), curl, and custom HTTP clients:

1. Open **Aksa mobile app -> Settings -> Connect Your Agent**.
2. Tap **Other** (or **Instinct**).
3. Copy the raw `aksa_pat_...` key to your clipboard. Aksa never embeds the raw key inside a shared prompt, message, or URL.

Send it on every MCP request:

```http
Authorization: Bearer aksa_pat_YOUR_KEY
Content-Type: application/json
Accept: application/json
```

## 3. Instinct Vault

When you tap **Instinct** in **Aksa mobile app -> Settings -> Connect Your Agent**, Aksa copies your Personal Access Key to your clipboard and opens a private setup message that instructs Instinct to store the key in its Vault and call `POST https://aksaspace.com/api/mcp` with the vaulted bearer token. The key itself is never included in the message text.

## Revoking Access

Open **Aksa mobile app -> Settings -> Connect Your Agent -> Connected** and revoke any key or OAuth session. Revocation takes effect immediately. See [Agent Security](/docs/mini-apps/reference/agent-security).
