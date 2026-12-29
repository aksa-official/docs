---
title: MCP Protocol
tab: reference
group: Aksa MCP
order: 62
pitch: Streamable HTTP JSON-RPC 2.0, 409 confirmation_required, 3-tier Agent Notifications, 90-day Agent Activity, errors, and rate limits.
---

The Aksa MCP server is the single door AI agents use to read your Actions, post check-ins, or manage mini apps. You do not need to write HTTP requests by hand when using a connected agent; think of **JSON-RPC 2.0 over Streamable HTTP** as a simple request-and-reply envelope sent to `POST https://aksaspace.com/api/mcp`.

## Request Headers

```http
POST /api/mcp HTTP/1.1
Host: aksaspace.com
Authorization: Bearer aksa_pat_YOUR_KEY
Content-Type: application/json
Accept: application/json
```

OAuth 2.1 clients send `Authorization: Bearer aksa_oat_...` instead. See [Authentication](/docs/mini-apps/ai-agents/agents-authentication) for how to obtain either token.

## Example `tools/list` Discovery Request

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/list",
  "params": {}
}
```

Copy-pasteable `curl` quickstart:

```bash
curl -X POST https://aksaspace.com/api/mcp \
  -H "Authorization: Bearer aksa_pat_YOUR_KEY" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

## Example `tools/call` Request & Response

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "tools/call",
  "params": {
    "name": "get_action_link",
    "arguments": {
      "actionId": "act_morning_read"
    }
  }
}
```

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "result": {
    "content": [
      {
        "type": "text",
        "text": "{\"ok\":true,\"shortUrl\":\"https://aksaspace.com/a/K9P4Q\"}"
      }
    ]
  }
}
```

## Confirmation Handshake (`409 confirmation_required`)

Routine proactive writes (`create_action` and `submit`) execute immediately in **1 step** and are protected by 1-tap Undo in **Agent Activity**.

Five high-impact writes use a two-step confirmation handshake:

- `create_mini_app` (includes Developer Terms acknowledgement)
- `submit_mini_app_for_review` (`publicCatalog` defaults to `false`)
- `archive_action`
- `create_room`
- `join_room`

On the first call without `confirmed: true`, the server returns `409 confirmation_required`:

```json
{
  "ok": false,
  "code": "confirmation_required",
  "details": {
    "summary": "Archive action 'Morning Read' and stop future reminders?"
  }
}
```

> [!CHECKPOINT] Always Wait For Explicit Consent
> Show `details.summary` to the person, wait for an explicit **yes**, and only then resend the exact call with `"confirmed": true`.

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "archive_action",
    "arguments": {
      "actionId": "act_morning_read",
      "confirmed": true
    }
  }
}
```

## 3-Tier Agent Notifications

Notifications use category `"agent"` (enabled unless opted out via `"off:agent"`, and always respecting `pushEnabled`) and follow `AGENT_NOTIFICATION_POLICY`:

| Tier | Behavior | Tools |
| --- | --- | --- |
| `push_and_in_app` | Mobile push + in-app notification + `agentActivity` | `submit`, `create_action`, `create_room`, `join_room`, `send_room_message`, `comment_post`, `create_mini_app`, `submit_mini_app_for_review`, `publish_mini_app`, `hide_mini_app` |
| `in_app_only` | In-app notification + `agentActivity` (no push buzz; never mentions "undo") | `update_profile`, `update_notification_settings`, `edit_action`, `archive_action`, `react_post`, `update_mini_app`, `upload_mini_app_bundle` |
| `activity_only` | `agentActivity` only (no notification, no push) | `get_invite_link`, `report_problem`, and all read-only / analytics / diagnostics tools |

### 60-Second Deduplication

Deduplication is scoped per `(connection, tool, targetId)` over a rolling **60-second window** (`AGENT_NOTIFICATION_WINDOW_MS = 60_000`). Distinct tools or targets notify immediately (for example, `create_action` followed by `submit` both notify), while identical retries on the same target within 60 seconds are suppressed.

### Deep-Link Targets & Curated Shortlinks

- Posts, proofs, comments, reactions: `/post/<postId>`
- Actions: `/action/<actionId>` (canonical) and `/a/<CODE>` (curated shortlink minted via `get_action_link` or returned by `create_action`)
- Profile updates: `/settings/agent-activity`
- Notification settings: `/notification-settings`
- Rooms: `/room/<roomId>`
- Mini Apps: `/developers/apps/<appId>`

### App-Required Submission Handoff (`app_submission_required`)

When `submit` is called for an Action whose proof requires the Aksa app (such as `mini_app`, `web` 1-30 min timed article reading, camera-locked `photo`, `video`, `voice_note`, `file`, `timer`, `stopwatch`, `focus_lock`, `screen_time`, GPS `location`, `qr`, `recite`, `ai_quiz`, `friend_confirm`, or `call`), the server returns a structured handoff payload instead of creating a fake post:

```json
{
  "ok": false,
  "code": "app_submission_required",
  "shortUrl": "https://aksaspace.com/a/<CODE>",
  "proofType": "web",
  "requiresApp": true,
  "completionMode": "app_required"
}
```

Always share `shortUrl` with the user:

- **Mobile (iOS / Android):** Opens directly inside the Aksa app via Universal Link / App Link to complete the proof.
- **Web / Laptop:** Displays a curated handoff page with a QR code to open on mobile, plus a timed-reading fallback for `web` articles (1-30 min).

## 90-Day Agent Activity Log

Every MCP **read** and **write** call is recorded into `agentActivity` for **90 days** (up to 100 entries via `GET /api/agent/activity`, supporting optional `?keyId=` and `?agentName=` filters). Read calls are recorded silently (`kind: "read"`, `canUndo: false`).

## Error Codes & Rate Limits

| Code / Limit | When | Recommended action |
| --- | --- | --- |
| HTTP `401` | Missing, expired, or revoked Bearer token. Includes `WWW-Authenticate: Bearer resource_metadata="https://aksaspace.com/.well-known/oauth-protected-resource"`. | Prompt the user to re-authenticate or rotate the Personal Access Key. |
| HTTP `403` | Forbidden: insufficient OAuth or PAT scope for the requested tool. | Issue a token with the required scope or ask the user to re-authorize with sufficient permissions. |
| HTTP `429` | Too Many Requests: rate limit exceeded. | Back off and retry; respect `Retry-After` if present and throttle bursts. |
| JSON-RPC `-32700` | Parse error: malformed JSON payload. | Validate JSON syntax and resend a well-formed request body. |
| JSON-RPC `-32600` | Invalid Request: missing or invalid `jsonrpc`, `id`, or `method`. | Send `"jsonrpc": "2.0"`, a valid `id`, and a supported `method` in every request. |
| JSON-RPC `-32601` | Method not found: unknown MCP method. | Call `tools/list` or check [MCP Tools](/docs/mini-apps/reference/agents-mcp-tools) for the supported method name. |
| JSON-RPC `-32602` | Invalid parameters or schema validation failure on a tool call. | Fix the tool arguments to match the schema before retrying. |
| `comment_post` (`20/min`) | More than 20 comments in a rolling minute. | Back off and avoid burst-commenting. |
| `react_post` (`60/min`) | More than 60 reactions in a rolling minute. | Batch or throttle automated reactions. |
| Mini App bundle upload | Exceeds 2 MB, uses disallowed v1 Bridge Scopes, matches a starter template verbatim, or violates CSP. | Trim bundle size, remove disallowed scopes, and customize the template before uploading. |

For related app-level error responses, see [Error Codes](/docs/mini-apps/reference/error-codes).

### JSON-RPC Error Envelope (`-32602`)

```json
{
  "jsonrpc": "2.0",
  "id": 8,
  "error": {
    "code": -32602,
    "message": "Invalid params: missing required field 'actionId'"
  }
}
```

## See Also

- [Authentication](/docs/mini-apps/ai-agents/agents-authentication) — Personal Access Keys (`aksa_pat_`) and OAuth 2.1 tokens (`aksa_oat_`).
- [MCP Tools](/docs/mini-apps/reference/agents-mcp-tools) — Complete catalog of available MCP tools and schemas.
- [Agent Security](/docs/mini-apps/reference/agents-security) — Threat model, confirmation handshakes, and revocation.
