---
title: Authentication
tab: guides
group: AI Agents
order: 41
pitch: Sign in with OAuth 2.1, or connect with a Personal Access Key from the Aksa app.
---

Every MCP call runs as one Aksa account. Aksa accepts two credentials: an OAuth 2.1 access token, or a Personal Access Key. Both go in the same header: `Authorization: Bearer ...`.

## Which Method To Use

| Client | Recommended auth |
|---|---|
| ChatGPT, Claude, Grok Bot | OAuth 2.1 (1-click). The client discovers Aksa and opens a browser sign-in. |
| Cursor, Codex, Claude Code, scripts, custom clients | Personal Access Key (`aksa_pat_...`). |

## OAuth 2.1 (1-Click)

OAuth is the recommended path for ChatGPT, Claude and Grok Bot. You do not copy a key. The client:

1. Calls `https://aksaspace.com/api/mcp` and reads the protected-resource metadata.
2. Discovers the authorization server.
3. Registers itself with Dynamic Client Registration.
4. Opens Aksa’s sign-in page with PKCE (`S256`).
5. Stores the access token and sends it as `Authorization: Bearer ...` on later MCP calls.

Discovery URLs:

| Document | URL |
|---|---|
| Protected resource | `https://aksaspace.com/.well-known/oauth-protected-resource` |
| Authorization server | `https://aksaspace.com/.well-known/oauth-authorization-server` |

You need an existing Aksa account. Sign-in connects that account; it does not create a new one. Never paste a password, SMS code, or access token into the chat. Those values belong only on Aksa’s sign-in page.

> [!NOTE] If OAuth Discovery Fails
> The MCP endpoint accepts a Personal Access Key today. If a client cannot load the well-known documents, or the connector asks for a token, generate a Personal Access Key and use that instead. Cursor, Codex, Claude Code and `curl` already use keys.

## Personal Access Keys

A Personal Access Key is a long-lived secret that starts with `aksa_pat_`. Use it when the client can send a custom `Authorization` header.

1. Open Aksa on your phone.
2. Go to **Settings › Account › Agent Keys**.
3. Tap **Generate Key**.
4. Tap **Copy Key**. Aksa shows the raw `aksa_pat_...` value once. Copy it now.
5. Paste it into the client’s secret storage, never into a chat.

Rules:

- You can keep up to **10** active keys.
- Each key is shown once. After you leave the screen, Aksa stores only a hash.
- You can revoke a key at any time from the same screen. Agents using that key stop working immediately.
- Labels are optional and at most 40 characters.

Send the key on every request:

```http
Authorization: Bearer aksa_pat_YOUR_KEY
Content-Type: application/json
Accept: application/json, text/event-stream
```

A missing, unknown, or revoked key is answered `401` before any MCP method runs.

## After You Connect

Ask the agent to call `get_me`. If the name and handle match your Aksa account, the connection is working. Then try a read such as `list_actions` before any write.

To disconnect:

- OAuth: disconnect the connector in the client, or revoke the session from Aksa if the app lists connected agents.
- Personal Access Key: **Settings › Account › Agent Keys**, then **Revoke**. Also delete the key from the client config.

See [Agent Security](/docs/mini-apps/reference/agent-security) for rotation, lost keys, and what never to commit.
