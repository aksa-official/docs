---
title: Agent Security
tab: reference
group: Aksa MCP
order: 63
pitch: Key handling, revocation via Settings -> Connect Your Agent, 1-tap Undo, visibility checks, and v1 Bridge scope boundaries.
---

Connect an AI agent to Aksa without giving up control of your account. Aksa MCP bounds every session with revocable credentials, explicit confirmation prompts, 1-tap Undo for proactive writes, and strict Room and block checks.

## Key Handling

Aksa supports two credential types for MCP clients. Both authenticate every request over HTTPS and can be revoked instantly.

| Credential type | Prefix | Storage | Rotation |
|---|---|---|---|
| Personal Access Key | `aksa_pat_...` | Agent Vault, env var, or local user config (e.g. `~/.codex/config.toml`) | Manual revoke & recreate in **Settings -> Connect Your Agent** |
| OAuth 2.1 Access Token | `aksa_oat_...` | Managed by the MCP client with PKCE S256 | Automatic rotating refresh tokens |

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

## 1-Tap Undo

Proactive 1-step writes (`create_action` and `submit`) are reversible with **1-tap Undo** in **Aksa mobile app -> Settings -> Agent Activity**. Undo restores state without requiring you to re-prompt your agent. Non-undoable writes (such as `update_profile` and `update_notification_settings`) never claim Undo support in notifications.

## Visibility & Block Enforcement

- `get_room`, `list_rooms`, and `send_room_message` enforce `memberHoldsSeat` — invited, pending, left, and removed users cannot read or message a Room.
- `comment_post` and `react_post` enforce post visibility and bidirectional block lists.
- `list_notifications` and `discover` filter blocked actors in both directions.
- `join_room` refuses private, invite-only, blocked, and closed Rooms.

## v1 Bridge Scope Boundary

Agents can only declare currently open v1 basic Bridge Scopes (`actions.checkin`, `calendar.write`). Any attempt to create, update, upload, or submit a Mini App with a closed scope is rejected with `scope_not_open`:

Example HTTP `422` response when declaring a closed scope:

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
> - Confirm revoked keys immediately return JSON-RPC `-32001` (`Unauthorized`).
> - Review **Settings -> Agent Activity** after connecting a new MCP client.

> [!TIP] Audit Agent Actions Anytime
> Every MCP call is recorded in **Settings -> Agent Activity** for 90 days. Review it after setting up a new client to confirm only the tools you expect are running.

See [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) for the authoritative table.

## Related

- [MCP Protocol](/docs/mini-apps/reference/mcp-protocol)
- [MCP Tools](/docs/mini-apps/reference/mcp-tools)
- [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes)
