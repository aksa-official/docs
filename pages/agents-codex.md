---
title: Codex And Other Clients
tab: guides
group: AI Agents
order: 46
pitch: Connect Codex, curl, or any Streamable HTTP MCP client to Aksa.
---

Any client that can `POST` JSON-RPC 2.0 to a Streamable HTTP URL can use Aksa. Send a Personal Access Key on every request.

## Codex

The Codex CLI, its IDE extension, and the ChatGPT desktop app share `~/.codex/config.toml`. Generate a key in Aksa under **Settings › Account › Agent Keys**, then add:

```toml
[mcp_servers.aksa]
url = "https://aksaspace.com/api/mcp"
http_headers = { Authorization = "Bearer aksa_pat_YOUR_KEY" }
```

If Codex can read an environment variable, you can keep the key out of the file:

```toml
[mcp_servers.aksa]
url = "https://aksaspace.com/api/mcp"
bearer_token_env_var = "AKSA_PAT"
```

Then export `AKSA_PAT=aksa_pat_YOUR_KEY` in the environment that starts Codex. An app launched outside your shell may not see that variable; use `http_headers` in that case.

## Generic Streamable HTTP Clients

Give the client:

| Setting | Value |
|---|---|
| URL | `https://aksaspace.com/api/mcp` |
| Transport | Streamable HTTP (sometimes named `http` or `streamable-http`) |
| Header | `Authorization: Bearer aksa_pat_YOUR_KEY` |

A client that can only launch a local process can reach Aksa through [mcp-remote](https://www.npmjs.com/package/mcp-remote), with the same header.

## curl Smoke Test

Set the key in your shell, then initialize and list tools. Do not paste the key into a shared log.

```bash
export AKSA_PAT="aksa_pat_YOUR_KEY"

curl -sS https://aksaspace.com/api/mcp \
  -H "Authorization: Bearer $AKSA_PAT" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"curl","version":"0"}}}'

curl -sS https://aksaspace.com/api/mcp \
  -H "Authorization: Bearer $AKSA_PAT" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'
```

A successful `initialize` returns `serverInfo.name` of `aksa` and `capabilities.tools`. A successful `tools/list` returns the eight tools in [MCP Tools](/docs/mini-apps/reference/mcp-tools).

Call one tool:

```bash
curl -sS https://aksaspace.com/api/mcp \
  -H "Authorization: Bearer $AKSA_PAT" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"get_me","arguments":{}}}'
```

| Result | Meaning |
|---|---|
| HTTP `401` | Missing, unknown, or revoked key. |
| HTTP `405` on `GET` | Expected. This endpoint accepts `POST` only. |
| HTTP `429` | More than 60 requests in 60 seconds for this key. Wait, then retry. |
| JSON-RPC `isError: true` | The tool ran and refused the call. Read the text content. |

## Disconnect

Revoke the key in Aksa, then remove it from Codex or the client config.
