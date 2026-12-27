---
title: Authentication
tab: guides
group: AI Agents
order: 41
pitch: Connect securely using OAuth 2.1, a Personal Access Key (aksa_pat_...), or Instinct Vault from the Aksa mobile app.
---

An AI agent needs your permission before it can read your Actions or post on your behalf. Every connection starts inside **Aksa mobile app -> Settings -> Connect Your Agent**, where you choose either automatic browser sign-in (OAuth 2.1) or a Personal Access Key (`aksa_pat_...`).

| Method | Best For | Token Prefix | Setup Flow |
| --- | --- | --- | --- |
| **OAuth 2.1** | ChatGPT, Claude, Grok Bot | `aksa_oat_...` | Automatic discovery + Google sign-in |
| **Personal Access Key** | Codex, Cursor, Claude Code, `curl` | `aksa_pat_...` | Copy key and send in `Authorization` header |
| **Instinct Vault** | Instinct | `aksa_pat_...` | Key copied to clipboard and stored in Vault |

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

## 2. Personal Access Key (`aksa_pat_...`)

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
      { "name": "list_actions", "description": "List Actions the user can access." }
    ]
  }
}
```

> [!WARNING] Treat Personal Access Keys Like Passwords
> Never commit an `aksa_pat_...` key to Git, paste it into a public issue, or include it in a query string. If a key leaks, revoke it immediately from **Settings -> Connect Your Agent -> Connected**.

## 3. Instinct Vault

When you tap **Instinct** in **Aksa mobile app -> Settings -> Connect Your Agent**, Aksa copies your Personal Access Key to your clipboard and opens a private setup message that instructs Instinct to store the key in its Vault and call `POST https://aksaspace.com/api/mcp` with the vaulted bearer token. The key itself is never included in the message text.

## Revoking Access

Open **Aksa mobile app -> Settings -> Connect Your Agent -> Connected** and revoke any key or OAuth session. Revocation takes effect immediately on the next request.

> [!CHECKPOINT] Verify Your Connection
> After connecting, run a read-only call such as `tools/list` (HTTP `200`) and confirm the request appears in **Settings -> Agent Activity**.

See [MCP Protocol](/docs/mini-apps/reference/agents-mcp-protocol) for the JSON-RPC wire format and [Agent Security](/docs/mini-apps/reference/agent-security) for token hygiene.
