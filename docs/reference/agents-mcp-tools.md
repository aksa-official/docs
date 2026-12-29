---
title: MCP Tools
tab: reference
group: Aksa MCP
order: 60
pitch: Complete reference for all 42 bounded, notification-first Aksa MCP tools across 9 domains, including confirmation rules, notification tiers, and Undo eligibility.
---

Aksa MCP exposes **42 bounded, notification-first tools** organized across **9 domains** over `POST https://aksaspace.com/api/mcp`.

Check `get_unread_counts` first instead of polling list tools repeatedly. Every list tool is hard-bounded with `limit` and `cursor` pagination and returns compact fields only. Every call is logged into `agentActivity` (90-day retention) and follows `AGENT_NOTIFICATION_POLICY`:

- **Tier 1 (`push_and_in_app`):** Mobile push + in-app notification + `agentActivity`.
- **Tier 2 (`in_app_only`):** In-app notification + `agentActivity` (no push buzz; never mentions "undo").
- **Tier 3 (`activity_only`):** `agentActivity` only (no notification, no push).

## 1. Profile (3)

| Tool | Parameters | Confirmation | Tier | Purpose |
| --- | --- | --- | --- | --- |
| `get_me` | none | Read-only | Tier 3 | Connected account summary. |
| `get_profile` | none | Read-only | Tier 3 | Display name, streak, player stats, Rooms joined, and Actions created. |
| `update_profile` | `username?` (3-30), `displayName?` (2-80), `bio?` (0-500) | Direct mutation | Tier 2 | Update profile fields with unique username claim; no Undo copy. |

## 2. Notifications (5)

| Tool | Parameters | Confirmation | Tier | Purpose |
| --- | --- | --- | --- | --- |
| `get_unread_counts` | none | Read-only | Tier 3 | Cheap check for `notificationsUnread`, `roomsUnread`, and `pendingRequests`. |
| `list_notifications` | `unread_only?` (default `true`), `limit?` (1-20), `cursor?` | Read-only | Tier 3 | Compact notifications, newest first, with blocked actors and retired types hidden. |
| `mark_notifications_read` | `ids?` (max 100), `all?` (`boolean`) | Direct mutation | Tier 3 | Mark explicit notification IDs or all notifications as read. |
| `get_notification_settings` | none | Read-only | Tier 3 | Read push enabled flag, categories, quiet hours, and time zone. |
| `update_notification_settings` | `pushEnabled?`, `categories?`, `quietHoursEnabled?`, `quietHoursStart?`, `quietHoursEnd?`, `timeZone?` | Direct mutation | Tier 2 | Update notification preferences. Appearance stays local in the Aksa app. |

## 3. Social / Rooms (10)

| Tool | Parameters | Confirmation | Tier | Purpose |
| --- | --- | --- | --- | --- |
| `list_rooms` | `filter?` (`all\|unread\|archived`), `limit?` (1-20), `cursor?` | Read-only | Tier 3 | Compact joined Rooms (`id`, `name`, `unreadCount`, `lastMessageAt`, `archived`). |
| `get_room` | `roomId` (required) | Read-only | Tier 3 | Details for one joined Room (requires active seat). |
| `list_room_messages` | `roomId` (required), `limit?` (1-20), `cursor?` | Read-only | Tier 3 | Bounded Room messages (unread-first, compact). |
| `send_room_message` | `roomId` (required), `text` (required, 1-2000 chars) | Direct mutation | Tier 1 | Send a text message into an active Room seat. |
| `join_room` | `roomId` (required), `confirmed?` | **409 confirmation_required** | Tier 1 | Join a public/open Room or send a join request; refuses private/blocked/closed Rooms. |
| `archive_room` | `roomId` (required) | Direct mutation | Tier 2 | Archive a joined Room personally (syncs with mobile archive list). |
| `unarchive_room` | `roomId` (required) | Direct mutation | Tier 2 | Restore a personally archived Room. |
| `list_archived_rooms` | `limit?` (1-20), `cursor?` | Read-only | Tier 3 | Compact personally archived Rooms. |
| `create_room` | `title` (required), `description?`, `visibility?`, `confirmed?` | **409 confirmation_required** | Tier 1 | Create a new Action Room after explicit user confirmation. |
| `search_rooms` | `query` (required), `limit?` (1-10) | Read-only | Tier 3 | Search published public Rooms (compact). |

## 4. Discover & Search (3)

| Tool | Parameters | Confirmation | Tier | Purpose |
| --- | --- | --- | --- | --- |
| `discover` | `roomCursor?`, `query?`, `section?` (`all\|rooms\|actions\|people`), `limit?` (1-10 per section) | Read-only | Tier 3 | Browse published Rooms, bundled Action templates, and People You May Know. Call `discover({ section: "actions", query })` before `create_action`. |
| `search` | `query` (required), `type?` (`users\|rooms\|mini_apps`), `limit?` (1-10 per type) | Read-only | Tier 3 | Bounded search across `users`, `rooms`, and `mini_apps`. |
| `get_follow_suggestions` | `limit?` (1-10) | Read-only | Tier 3 | Compact People You May Know suggestions. |

## 5. Actions & Habits (8)

| Tool | Parameters | Confirmation | Tier | Purpose |
| --- | --- | --- | --- | --- |
| `list_actions` | `limit?` (1-20), `cursor?` | Read-only | Tier 3 | Compact owned standalone Actions including proof type and completion mode. |
| `get_action` | `actionId` (required) | Read-only | Tier 3 | One owned standalone Action's details by `actionId`. |
| `create_action` | `title` (required), `proofType?` (all 24 proof types), `cadence?`, `visibility?`, `linkedRoomIds?`, `deadline?`, etc. | **1-step immediate** | Tier 1 | **1-tap Undo**; returns canonical URL plus curated `/a/<CODE>` `shortUrl`. |
| `edit_action` | `actionId` (required), `title?`, `description?`, `visibility?`, `deadline?`, `cadence?`, `frequency?`, `days?`, `durationDays?`, `linkedRoomIds?` | Direct mutation | Tier 2 | Update fields on an owned standalone Action (AI-check stays app-only). |
| `archive_action` | `actionId` (required), `confirmed?` | **409 confirmation_required** | Tier 2 | Soft-archive an Action without deleting history. |
| `submit` | `caption` (required), `actionId?`, `goalTitle?`, `primitiveType?`, `note?`, `visibility?`, `url?`, `photoUrl?`, `count?`, `value?`, `choice?`, `choices?`, `timeZone?`, `dayKey?` | **1-step immediate** | Tier 1 | **1-tap Undo**; submits proof or returns `app_submission_required` with `/a/<CODE>` `shortUrl` for app-required proofs. |
| `get_action_progress` | `actionId` (required) | Read-only | Tier 3 | Streak, stats, and recent completions (max 10) for an owned Action. |
| `get_action_about` | `actionId` (required) | Read-only | Tier 3 | Description, proof rules, cadence, linked Rooms, and `/a/<CODE>` link. |

## 6. Share (3)

| Tool | Parameters | Confirmation | Tier | Purpose |
| --- | --- | --- | --- | --- |
| `get_invite_link` | none | Direct / idempotent | Tier 3 | Return or create the caller's active personal Aksa invite link. |
| `get_action_link` | `actionId` (required) | Direct / idempotent | Tier 3 | Mint or return curated `shortUrl` (`https://aksaspace.com/a/<CODE>`) for an owned Action. |
| `get_share_link` | `url` (required) | Direct / idempotent | Tier 3 | Shorten a Room, template, or shared Action URL into `/i/<CODE>`. |

## 7. Posts (2)

Interactions only — there is no feed-browsing tool; agents learn about new activity via notifications.

| Tool | Parameters | Confirmation | Tier | Purpose |
| --- | --- | --- | --- | --- |
| `comment_post` | `postId` (required), `content` (required, 1-2000 chars), `parentCommentId?` | Direct mutation | Tier 1 | Post a comment or reply on a visible post (rate limit `20/min`). |
| `react_post` | `postId` (required), `reaction?` (`like\|unlike\|toggle`) | Direct mutation | Tier 2 | Like, unlike, or toggle a reaction on a visible post (rate limit `60/min`). |

## 8. Utility (1)

| Tool | Parameters | Confirmation | Tier | Purpose |
| --- | --- | --- | --- | --- |
| `report_problem` | `text` (required, 1-4000 chars) | Direct mutation | Tier 3 | Submit a problem or feedback report to the Aksa team. |

## 9. Mini Apps — Developer (7)

| Tool | Parameters | Confirmation | Tier | Purpose |
| --- | --- | --- | --- | --- |
| `list_my_mini_apps` | `limit?` (1-20), `cursor?` | Read-only | Tier 3 | Compact owned Mini Apps (`appId`, `name`, `status`, `latestVersion`, `category`). |
| `get_mini_app` | `appId` (required), `includeBundle?`, `version?` | Read-only | Tier 3 | Full metadata, `studioUrl`, `liveUrl`, scopes, versions/review feedback, optional `bundleSource` (max 2 MB). |
| `check_mini_app_live` | `appId` (required) | Read-only | Tier 3 | Run live readiness and bundle inspection checks before or after submitting. |
| `create_mini_app` | `name` (required, 1-30 chars), `description?`, `category?`, `tags?`, `scopes?`, `confirmed?` | **409 confirmation_required** | Tier 1 | Includes Developer Terms acknowledgement; only v1 basic Bridge Scopes allowed. |
| `update_mini_app` | `appId` (required), `name?`, `description?`, `category?`, `tags?`, `scopes?`, `visibility?`, `showcase?`, `suggestedAction?`, `iconSvg?`, `iconClay?`, `iconImage?` | Direct mutation | Tier 2 | Update metadata, validate scopes, or change visibility (`publish`, `unpublish`, `hide`, `remove`). |
| `upload_mini_app_bundle` | `appId` (required), `manifest` (required), `html` (required), `changelog?` | Direct mutation | Tier 2 | Validate and save a draft bundle (manifest, scope, size, and CSP checks). |
| `submit_mini_app_for_review` | `appId` (required), `version?`, `changelog?`, `publicCatalog?` (default `false`), `confirmed?` | **409 confirmation_required** | Tier 1 | Submit a version for review; returns `studioUrl` (and `liveUrl` when live). |

> [!NOTE] Total Tool Count
> 3 Profile + 5 Notifications + 10 Social / Rooms + 3 Discover & Search + 8 Actions & Habits + 3 Share + 2 Posts + 1 Utility + 7 Mini Apps = **42 MCP tools**.

## All 24 Proof Types & `/a/<CODE>` Handoff

`create_action` supports all 24 Aksa proof types: `photo`, `video`, `voice_note`, `link`, `web` (1-30 min timed reader), `mini_app`, `file`, `question`, `note`/`text`, `choice`, `ai_quiz`, `recite`, `counter`, `steps`, `reps`, `timer`, `stopwatch`, `focus_lock`, `screen_time`, `location`, `qr`, `self_confirm`, `friend_confirm`, `call`, and `ai_agent`.

- **Direct MCP `submit`:** `self_confirm`, `question`/`note`/`text`, `ai_agent`, `choice`, `counter`/`steps`/`reps`, `link` (with `url`), and non-camera-locked `photo` (with `photoUrl`).
- **App-required handoff (`app_submission_required`):** `mini_app`, `web` timed reader, camera-locked `photo`, `video`, `voice_note`, `file`, `timer`, `stopwatch`, `focus_lock`, `screen_time`, GPS `location`, `qr`, `recite`, `ai_quiz`, `friend_confirm`, and `call`. Share the returned `shortUrl` (`https://aksaspace.com/a/<CODE>`).

## Example `tools/call` & Confirmation Handshake

```json
{
  "jsonrpc": "2.0",
  "id": 21,
  "method": "tools/call",
  "params": {
    "name": "get_action_link",
    "arguments": { "actionId": "act_morning_walk_01" }
  }
}
```

Tools marked **409 confirmation_required** return a structured preview on the first call. Ask the user to confirm in plain language, then resend the same arguments with `"confirmed": true`:

```json
{
  "jsonrpc": "2.0",
  "id": 22,
  "result": {
    "isError": true,
    "content": [
      {
        "type": "text",
        "text": "{\"ok\":false,\"status\":409,\"code\":\"confirmation_required\",\"summary\":\"Archive Morning Walk? History is preserved.\"}"
      }
    ]
  }
}
```

> [!CHECKPOINT] Best Practices
> - Check `get_unread_counts` first instead of polling list tools.
> - Search with `discover({ section: "actions", query })` before calling `create_action`.
> - Only send `confirmed: true` after the user explicitly approves the preview summary.

## Related

- [MCP Protocol](/docs/mini-apps/reference/mcp-protocol)
- [MCP Resources And Prompts](/docs/mini-apps/reference/mcp-resources-and-prompts)
- [Agent Security](/docs/mini-apps/reference/agents-security)
- [Limits And Quotas](/docs/mini-apps/reference/limits-and-quotas)
