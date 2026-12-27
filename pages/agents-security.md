---
title: Agent Security
tab: reference
group: Aksa MCP
order: 63
pitch: Key handling, revocation via Settings -> Connect Your Agent, 1-tap Undo, visibility checks, and v1 Bridge scope boundaries.
---

Aksa MCP is designed so your AI agent can be genuinely helpful while keeping your account, data, and Mini Apps strictly bounded.

## Key Handling

- Personal Access Keys start with `aksa_pat_...` and are copied only to your device clipboard — never embedded in shared setup messages, URLs, prompts, or transcripts.
- OAuth 2.1 access tokens (`aksa_oat_...`) use PKCE S256 and rotating refresh tokens.
- Store keys only in your agent's Vault, environment variables, or local user config (for example `~/.codex/config.toml`). Never commit them to a git repository.

## Instant Revocation

To disconnect or rotate a key immediately:

1. Open the **Aksa mobile app -> Settings -> Connect Your Agent -> Connected**.
2. Revoke the agent key or OAuth session.

Subsequent requests fail immediately with HTTP `401`.

## 1-Tap Undo

Proactive 1-step writes (`create_action` and `submit`) are reversible with **1-tap Undo** in **Aksa mobile app -> Settings -> Agent Activity**. Undo restores state without requiring you to re-prompt your agent. Non-undoable writes (such as `update_profile` and `update_notification_settings`) never claim Undo support in notifications.

## Visibility & Block Enforcement

- `get_room`, `list_rooms`, and `send_room_message` enforce `memberHoldsSeat` — invited, pending, left, and removed users cannot read or message a Room.
- `comment_post` and `react_post` enforce post visibility and bidirectional block lists.
- `list_notifications` and `discover` filter blocked actors in both directions.
- `join_room` refuses private, invite-only, blocked, and closed Rooms.

## v1 Bridge Scope Boundary

Agents can only declare currently open v1 basic Bridge Scopes (`actions.checkin`, `calendar.write`). Any attempt to create, update, upload, or submit a Mini App with a closed scope is rejected with `scope_not_open`. See [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) for the authoritative table.
