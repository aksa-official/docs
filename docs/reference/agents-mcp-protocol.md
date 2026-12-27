---
title: MCP Protocol
tab: reference
group: Aksa MCP
order: 62
pitch: Streamable HTTP JSON-RPC 2.0, 409 confirmation_required, 3-tier Agent Notifications, 90-day Agent Activity, errors, and rate limits.
---

Aksa MCP speaks **JSON-RPC 2.0 over Streamable HTTP** at `POST https://aksaspace.com/api/mcp`.

## Request Headers

```http
Authorization: Bearer aksa_pat_YOUR_KEY
Content-Type: application/json
Accept: application/json
```

OAuth 2.1 clients send `Authorization: Bearer aksa_oat_...` instead.

## Confirmation Handshake (`409 confirmation_required`)

Routine proactive writes (`create_action` and `submit`) execute immediately in **1 step** and are protected by 1-tap Undo in **Agent Activity**.

Five high-impact writes use a two-step confirmation handshake:

- `create_mini_app` (includes Developer Terms acknowledgement)
- `submit_mini_app_for_review` (`publicCatalog` defaults to `false`)
- `archive_action`
- `join_room`
- `leave_room`

On the first call without `confirmed: true`, the server returns `409 confirmation_required` with `details.summary`. Show that summary to the person, wait for an explicit **yes**, then resend the exact call with `confirmed: true`.

## 3-Tier Agent Notifications

Notifications use category `"agent"` (enabled unless opted out via `"off:agent"`, and always respecting `pushEnabled`) and follow `AGENT_NOTIFICATION_POLICY`:

| Tier | Behavior | Tools |
| --- | --- | --- |
| `push_and_in_app` | Mobile push + in-app notification + `agentActivity` | `submit`, `create_action`, `join_room`, `leave_room`, `send_room_message`, `comment_post`, `create_mini_app`, `submit_mini_app_for_review`, `publish_mini_app`, `hide_mini_app` |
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

- HTTP `401` with `WWW-Authenticate: Bearer resource_metadata="https://aksaspace.com/.well-known/oauth-protected-resource"` when unauthenticated.
- JSON-RPC `-32602` for invalid parameters or schema validation errors.
- Per-tool social rate limits: `comment_post` (`20/min`), `react_post` (`60/min`).
- Mini App bundle upload enforces 2 MB maximum size, allowed v1 Bridge Scopes, non-verbatim starter template checks, and strict CSP compliance.
