---
title: Agent Security
tab: reference
group: Aksa MCP
order: 63
pitch: OAuth scopes, confirmation flows, isolated Mini App origin, zero Aksa cookies, notification-first bounded pagination, key handling, and instant revocation.
---

Connect an AI assistant to Aksa without giving up control of your account. Aksa MCP bounds every session with revocable credentials, explicit confirmation gates, **1-tap Undo** for proactive writes, strict Room and block checks, and isolated Mini App execution.

## Credential & OAuth Scope Handling

Aksa supports two credential types for MCP clients. Both authenticate every request over HTTPS and can be revoked instantly.

| Credential Type | Prefix | Storage | Rotation |
| --- | --- | --- | --- |
| Personal Access Key | `aksa_pat_...` | Agent Vault, env var, or local user config (e.g. `~/.codex/config.toml`) | Manual revoke & recreate in **Settings -> Connect Your Agent** |
| OAuth 2.1 Access Token | `aksa_oat_...` | Managed by the MCP client with PKCE S256 | Automatic rotating refresh tokens |

OAuth 2.1 tokens are issued only after you explicitly sign in with Google and approve access via `/connect-mcp`. Clients never receive your Google password or Aksa session cookies.

> [!WARNING] Never Commit Or Share Keys
> Personal Access Keys are copied only to your device clipboard. Never embed `aksa_pat_...` or `aksa_oat_...` values in shared setup messages, URLs, prompts, transcripts, or git repositories.

## Instant Revocation

To disconnect or rotate a key immediately:

1. Open the **Aksa mobile app -> Settings -> Connect Your Agent -> Connected**.
2. Revoke the agent key or OAuth session.

Subsequent requests fail immediately with HTTP `401`:

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "error": {
    "code": -32001,
    "message": "Unauthorized: invalid or revoked token"
  }
}
```

## Confirmation Flows & 1-Tap Undo

- **Two-step confirmation (`409 confirmation_required`):** High-impact writes (`create_room`, `join_room`, `archive_action`, `create_mini_app`, and `submit_mini_app_for_review`) pause with a structured preview until you explicitly approve and the client resends `"confirmed": true`.
- **1-tap Undo:** Proactive 1-step writes (`create_action` and `submit`) are reversible with **1-tap Undo** in **Aksa mobile app -> Settings -> Agent Activity**. Non-undoable writes (such as `update_profile` and `update_notification_settings`) never claim Undo support in notifications.

## Isolated Mini App Origin & Zero Aksa Cookies

- Every Mini App executes inside a sandboxed, **isolated origin** separate from `aksaspace.com`.
- **Zero Aksa cookies:** Mini Apps and MCP clients never receive Aksa web session cookies or ambient browser credentials.
- All Mini App host interactions go through the versioned, permission-checked Aksa Bridge.

## Notification-First & Bounded Pagination

- **Notification-first:** Agents check `get_unread_counts` first instead of polling list endpoints repeatedly or browsing feeds.
- **Hard-bounded pagination:** Every list and search tool enforces strict `limit` caps (`1-20` for notifications, Rooms, messages, Actions, and Mini Apps; `1-10` for search and discovery sections) with `cursor` pagination and compact payloads only.
- **90-day audit trail:** Every MCP tool call is logged in **Settings -> Agent Activity** for 90 days.

## Visibility & Block Enforcement

- `get_room`, `list_rooms`, `list_room_messages`, and `send_room_message` enforce `memberHoldsSeat` — invited, pending, left, and removed users cannot read or message a Room.
- `comment_post` and `react_post` enforce post visibility and bidirectional block lists.
- `list_notifications` and `discover` filter blocked actors in both directions.
- `join_room` refuses private, invite-only, blocked, and closed Rooms.

## v1 Bridge Scope Boundary

Agents can only declare currently open v1 basic Bridge Scopes (`actions.checkin`, `calendar.write`). Any attempt to create, update, upload, or submit a Mini App with a closed scope is rejected with HTTP `422` and code `scope_not_open`:

```json
{
  "ok": false,
  "code": "scope_not_open",
  "checks": {
    "errors": [
      "Scope \"location.foreground\" is not open yet. We are opening sensitive permissions step by step. For now apps can use check-in and calendar."
    ]
  }
}
```

> [!CHECKPOINT] Security Readiness
> - Store `aksa_pat_...` keys in an environment variable or agent vault, never in source control.
> - Only send `confirmed: true` after explicit user approval of a `409 confirmation_required` preview.
> - Confirm revoked keys immediately return JSON-RPC `-32001` (`Unauthorized`).
> - Review **Settings -> Agent Activity** after connecting a new MCP client.

See [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) for the authoritative Bridge scope table.

## Related

- [Authentication](/docs/mini-apps/guides/authentication)
- [MCP Protocol](/docs/mini-apps/reference/mcp-protocol)
- [MCP Tools](/docs/mini-apps/reference/mcp-tools)
- [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes)
