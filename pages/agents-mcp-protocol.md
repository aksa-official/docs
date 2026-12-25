---
title: MCP Protocol
tab: reference
group: AI Agents
order: 41
pitch: How the Aksa MCP endpoint speaks Streamable HTTP and JSON-RPC 2.0.
---

`https://aksaspace.com/api/mcp` is a Streamable HTTP MCP server. Clients `POST` one JSON-RPC 2.0 message per request. The server answers in JSON. There is no event stream to open.

## Request

```http
POST /api/mcp HTTP/1.1
Host: aksaspace.com
Authorization: Bearer aksa_pat_YOUR_KEY
Content-Type: application/json
Accept: application/json, text/event-stream
```

OAuth clients send the OAuth access token in the same `Authorization` header.

`GET` is not supported. The server answers `405` with `Allow: POST`.

## Methods

| Method | Result |
|---|---|
| `initialize` | Protocol version, `capabilities.tools`, `serverInfo.name: "aksa"`, and short instructions. |
| `notifications/initialized` | `202` with an empty body. |
| `ping` | Empty result. |
| `tools/list` | The eight tools, each with `name`, `description`, `inputSchema`, and annotations. |
| `tools/call` | Tool result as text JSON, or `isError: true`. |

Supported protocol versions: `2024-11-05`, `2025-03-26`, `2025-06-18`. If the client asks for another version, the server answers `2025-03-26`.

## Errors

| HTTP | When |
|---|---|
| `401` | Missing, unknown, or revoked credential. Body: `{ "error": "Unauthorized. Use Authorization: Bearer aksa_pat_..." }`. |
| `400` | The body is not JSON. JSON-RPC parse error `-32700`. |
| `429` | More than 60 requests in 60 seconds for this key. |
| `500` | The server failed before it could answer. |

JSON-RPC errors use HTTP `200` with an `error` object:

| Code | When |
|---|---|
| `-32700` | Parse error. |
| `-32600` | Not a JSON-RPC 2.0 request. |
| `-32601` | Unknown method. |
| `-32602` | Unknown tool, or invalid tool params. |

A tool that runs and refuses the work is not a JSON-RPC error. It is a result with `isError: true`.

## Rate Limit

Each Personal Access Key may send 60 MCP requests per 60 seconds. When the limit is reached, the server answers HTTP `429`. Wait, then retry. Do not loop `tools/call` faster than a person would.

## Smoke Test

See [Codex And Other Clients](/docs/mini-apps/guides/codex-and-other-clients) for `initialize` and `tools/list` with `curl`.
