---
title: Authentication
tab: guides
group: AI Agents
order: 41
pitch: Connect securely to Aksa MCP via OAuth 2.1 at /connect-mcp, a Personal Access Key (aksa_pat_...), or Instinct Vault.
---

An AI assistant needs your explicit permission before it can read your Actions, check unread notifications, or build Mini Apps on your behalf. Every connection starts inside **Aksa mobile app -> Settings -> Connect Your Agent** (or the web consent flow at `https://aksaspace.com/connect-mcp`), where you choose either automatic browser sign-in (**OAuth 2.1**) or a **Personal Access Key** (`aksa_pat_...`).

| Method | Best For | Token Prefix | Setup Flow |
| --- | --- | --- | --- |
| **OAuth 2.1** | ChatGPT, Claude, Grok Bot | `aksa_oat_...` | Automatic discovery + Google sign-in at `/connect-mcp` |
| **Personal Access Key** | Codex, Cursor, Claude Code, `curl` | `aksa_pat_...` | Copy key and send in `Authorization` header |
| **Instinct Vault** | Instinct | `aksa_pat_...` | Key copied to clipboard and stored in Vault |

## 1. OAuth 2.1 Browser Sign-In (`/connect-mcp`)

OAuth 2.1 clients discover Aksa's authorization server automatically and never ask you to copy or paste a secret key:

1. Open **Aksa mobile app -> Settings -> Connect Your Agent** and pick **ChatGPT**, **Claude**, or **Grok Bot** — or open `https://aksaspace.com/connect-mcp` directly in your browser.
2. Add the Aksa MCP server URL to your client:

```text
https://aksaspace.com/api/mcp
```

3. Your client receives a `401 Unauthorized` challenge pointing to `/.well-known/oauth-protected-resource`, reads `/.well-known/oauth-authorization-server`, and registers dynamically if needed.
4. Sign in with Google on the Aksa consent page, review the requested access, and tap **Allow**.
5. Your client exchanges the PKCE-protected authorization code for an access token (`aksa_oat_...`) and begins making authenticated MCP calls.

The flow uses **PKCE S256**, short-lived authorization codes, and rotating refresh tokens.

| Discovery / Endpoint | URL |
| --- | --- |
| Web Consent Flow | `https://aksaspace.com/connect-mcp` |
| Protected Resource Metadata | `https://aksaspace.com/.well-known/oauth-protected-resource` |
| MCP Path Resource Metadata | `https://aksaspace.com/.well-known/oauth-protected-resource/api/mcp` |
| Authorization Server Metadata | `https://aksaspace.com/.well-known/oauth-authorization-server` |
| Dynamic Client Registration | `POST https://aksaspace.com/api/oauth/register` |
| Authorization | `GET https://aksaspace.com/api/oauth/authorize` |
| Token | `POST https://aksaspace.com/api/oauth/token` |
| Revocation | `POST https://aksaspace.com/api/oauth/revoke` |

### Unauthenticated Challenge Response

Requests to `/api/mcp` without a valid bearer token return HTTP `401` so OAuth clients know where to begin discovery:

```http
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer resource_metadata="https://aksaspace.com/.well-known/oauth-protected-resource"
Content-Type: application/json

{
  "error": "unauthorized",
  "message": "Missing or invalid bearer token."
}
```

## 2. Client Setup Quick Reference

| Client | Auth Method | Quick Setup |
| --- | --- | --- |
| **ChatGPT** | OAuth 2.1 | Add remote MCP server `https://aksaspace.com/api/mcp`, then complete `/connect-mcp` Google sign-in. See [ChatGPT](/docs/mini-apps/guides/chatgpt). |
| **Claude** (Web, Desktop, Code) | OAuth 2.1 or `aksa_pat_...` | Add `https://aksaspace.com/api/mcp` as a remote connector and approve via `/connect-mcp`, or pass a Bearer key in Claude Code. See [Claude](/docs/mini-apps/guides/claude). |
| **Cursor** | Personal Access Key (`aksa_pat_...`) | Add `aksa` to `.cursor/mcp.json` with `Authorization: Bearer ${AKSA_PAT}`. See [Cursor](/docs/mini-apps/guides/cursor). |
| **Grok Bot** | OAuth 2.1 | Add remote MCP server `https://aksaspace.com/api/mcp` and approve via `/connect-mcp`. See [Grok Bot](/docs/mini-apps/guides/grok-bot). |
| **Codex** (CLI / IDE) | Personal Access Key (`aksa_pat_...`) | Configure `https://aksaspace.com/api/mcp` in `~/.codex/config.toml` using your environment variable. See [Codex & Other Clients](/docs/mini-apps/guides/codex-and-other-clients). |

## 3. Personal Access Key (`aksa_pat_...`)

Use a Personal Access Key for Codex, Cursor, Claude Code (with header), `curl`, and custom HTTP clients:

1. Open **Aksa mobile app -> Settings -> Connect Your Agent**.
2. Tap **Other** (or **Instinct**).
3. Copy the raw `aksa_pat_...` key to your clipboard. Aksa never embeds the raw key inside a shared prompt, message, or URL.

Send it on every MCP request:

```http
POST /api/mcp HTTP/1.1
Host: aksaspace.com
Authorization: Bearer aksa_pat_YOUR_KEY
Content-Type: application/json
Accept: application/json
```

```json
// Request
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/list",
  "params": {}
}

// Response (200 OK)
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "tools": [
      { "name": "get_me", "description": "Return the authenticated Aksa profile." },
      { "name": "get_unread_counts", "description": "Cheap check for unread counts." }
    ]
  }
}
```

> [!WARNING] Treat Personal Access Keys Like Passwords
> Never commit an `aksa_pat_...` key to Git, paste it into a public issue, or include it in a query string. If a key leaks, revoke it immediately from **Settings -> Connect Your Agent -> Connected**.

## 4. Instinct Vault

When you tap **Instinct** in **Aksa mobile app -> Settings -> Connect Your Agent**, Aksa copies your Personal Access Key to your clipboard and opens a private setup message that instructs Instinct to store the key in its Vault and call `POST https://aksaspace.com/api/mcp` with the vaulted bearer token. The key itself is never included in the message text.

## Revoking Access

Open **Aksa mobile app -> Settings -> Connect Your Agent -> Connected** and revoke any key or OAuth session. Revocation takes effect immediately on the next request and returns HTTP `401`.

> [!CHECKPOINT] Verify Your Connection
> After connecting, run a read-only call such as `tools/list` or `get_me` (HTTP `200`) and confirm the request appears in **Settings -> Agent Activity**.

See [MCP Protocol](/docs/mini-apps/reference/agents-mcp-protocol) for the JSON-RPC wire format and [Agent Security](/docs/mini-apps/reference/agent-security) for security best practices.
