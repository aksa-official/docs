---
title: MCP Tools
tab: reference
group: Aksa MCP
order: 60
pitch: Exact reference for all 31 Aksa MCP tools, confirmation rules, notification tiers, URLs, shortlinks, and Undo eligibility.
---

Aksa MCP lets connected AI agents read your Aksa context, create Actions, submit check-ins, and build Mini Apps on your behalf—while keeping destructive or sensitive steps behind explicit confirmations.

In plain terms: **read tools** look things up silently, **direct write tools** act immediately and log the change, and **confirmation-required tools** pause with a preview until you say yes.

It exposes **31 tools** over `POST https://aksaspace.com/api/mcp`. Every call is logged into `agentActivity` (90-day retention). Notification tiers come directly from `AGENT_NOTIFICATION_POLICY`:

- **Tier 1 (`push_and_in_app`):** Mobile push + in-app notification + `agentActivity`.
- **Tier 2 (`in_app_only`):** In-app notification + `agentActivity` (no push buzz; never mentions "undo").
- **Tier 3 (`activity_only`):** `agentActivity` only (no notification, no push).

## Read Tools (11)

All read tools are Tier 3 (`activity_only`), never require `confirmed`, and never trigger Undo.

| Tool | Parameters | Purpose |
| --- | --- | --- |
| `get_me` | none | Return the Aksa account connected to this MCP session. |
| `get_profile` | none | Display name, streak, computed player stats, Rooms joined, and standalone Actions created. |
| `list_actions` | none | List the signed-in user's standalone Actions, including `proofType`, `proofFamily`, `requiresApp`, `completionMode`, and `proofSummary`. Call `get_action_link` to mint the curated `/a/<CODE>` shortlink for any Action. |
| `list_posts` | `limit?` (1-50) | List the signed-in user's recent posts. |
| `list_rooms` | none | List Action Rooms where the caller holds an active seat, with member count, role, and active Actions summary. |
| `get_room` | `roomId` (required) | Details for one Room (requires active seat): title, members (display names), active Actions, `lastActivityAtMs`. |
| `list_notifications` | `limit?` (1-20) | Recent Aksa notifications (newest first), with blocked actors and retired types hidden. |
| `get_notification_settings` | none | Read push enabled flag, categories, quiet hours, and time zone. |
| `discover` | `roomCursor?`, `query?`, `section?` (`all`, `rooms`, `actions`, `people`), `limit?` (1-50) | Search/browse published public Rooms, bundled Action templates, and People You May Know. Call `discover({ section: 'actions', query })` before `create_action`. |
| `list_my_mini_apps` | none | List owned Mini Apps with `appId`, `name`, `status`, `latestVersion`, `category`, and stats summary. |
| `get_mini_app` | `appId` (required), `includeBundle?`, `version?` | Full metadata, `studioUrl`, `liveUrl` (when live), enabled Bridge Scopes, versions/review feedback. Pass `includeBundle: true` (and optional `version`) to load `bundleSource` (`{ version, html, manifest }`, capped at 2 MB). |

## Diagnostics & Analytics Tools (2)

Both are read-only, Tier 3 (`activity_only`), and never trigger Undo.

| Tool | Parameters | Purpose |
| --- | --- | --- |
| `get_mini_app_analytics` | `appId` (required), `from?`, `to?` (`YYYY-MM-DD`) | Aggregate analytics over the date range (defaults to last 30 days WIB). |
| `check_mini_app_live` | `appId` (required) | Run live readiness and bundle inspection checks before or after submitting. |

## Write Tools — Actions & Posts (5)

| Tool | Parameters | Confirmation | Tier | Undo / Links |
| --- | --- | --- | --- | --- |
| `get_action_link` | `actionId` (required) | Direct / idempotent | Tier 3 (`activity_only`) | Mints or returns curated `shortUrl` (`https://aksaspace.com/a/<CODE>`) plus `requiresApp`, `completionMode`, `proofType`, `proofFamily`, and `proofSummary`. Always share `shortUrl` when an Action needs the Aksa app. |
| `create_action` | `title` (required), `description?`, `visibility?` (`private`, `friends`, `public`), `proofType?` (all 24 proof types: `photo`, `video`, `voice_note`, `link`, `web`, `mini_app`, `file`, `question`, `note`, `text`, `choice`, `ai_quiz`, `recite`, `counter`, `steps`, `reps`, `timer`, `stopwatch`, `focus_lock`, `screen_time`, `location`, `qr`, `self_confirm`, `friend_confirm`, `call`, `ai_agent`; plus aliases `article`, `pomodoro`, `gps`, `confirm`, `miniapp`, `voice`, `url`, `check_in`, `answer`), `type?`, `cadence?`, `frequency?`, `days?`, `durationDays?`, `linkedRoomIds?`, `deadline?`, `requireCamera?`, `source?` (`all`, `camera`), `webUrl?`, `webMinutes?` (1-30), `webTitle?`, `miniAppId?`, `durationMinutes?` (1-720), `maxMinutes?` (1-1440), `strict?`, `pomodoro?` (`workMinutes`, `restMinutes`, `rounds`), `target?`, `unit?`, `countMode?` (`target`, `sets`, `avoidance`), `sets?`, `repsPerSet?`, `exercise?`, `prompt?`, `minWords?`, `options?`, `multiple?`, `targetText?`, `minScore?`, `placeName?`, `requireGps?`, `behavior?` (`do`, `avoid`), `meetUrl?`, `confirmed?` | **1-step immediate** (`confirmed` accepted harmlessly) | Tier 1 (`push_and_in_app`) | **1-tap Undo**; returns canonical `url` (`https://aksaspace.com/action/<id>`) plus curated `shortUrl` (`https://aksaspace.com/a/<CODE>`), `requiresApp`, `completionMode`, and `proofSummary` |
| `submit` | `caption` (required), `actionId?`, `goalTitle?`, `primitiveType?` (`submit`, `answer`, `counter`, `timer`, `check_in`, `confirm`), `note?`, `visibility?` (`private`, `public`), `url?`, `photoUrl?`, `count?`, `value?`, `choice?`, `choices?`, `timeZone?`, `dayKey?` | **1-step immediate** (replaces removed `create_post`) | Tier 1 (`push_and_in_app`) | **1-tap Undo**; returns `https://aksaspace.com/post/<id>` for direct MCP proof (`self_confirm`, `question`/`note`/`text`, `ai_agent`, `choice`, `counter`/`steps`/`reps`, `link`, non-camera-locked `photo`). For app-required proofs (`mini_app`, `web` 1-30 min timed reader, camera-locked `photo`, `video`, `voice_note`, `file`, `timer`, `stopwatch`, `focus_lock`, `screen_time`, GPS `location`, `qr`, `recite`, `ai_quiz`, `friend_confirm`, `call`), returns `{ ok: false, code: 'app_submission_required', shortUrl: 'https://aksaspace.com/a/<CODE>', ... }`. |
| `edit_action` | `actionId` (required), `title?`, `description?`, `visibility?`, `deadline?`, `cadence?`, `frequency?`, `days?`, `durationDays?`, `linkedRoomIds?` | Direct mutation | Tier 2 (`in_app_only`) | No Undo copy; AI-check stays app-only |
| `archive_action` | `actionId` (required), `confirmed?` | **409 confirmation_required** | Tier 2 (`in_app_only`) | Soft-archives without deleting history |

## Write Tools — Mini Apps (4)

| Tool | Parameters | Confirmation | Tier | Notes |
| --- | --- | --- | --- | --- |
| `create_mini_app` | `name` (required, 1-30 chars), `description?`, `category?`, `tags?`, `scopes?`, `confirmed?` | **409 confirmation_required** (includes Developer Terms acknowledgement) | Tier 1 (`push_and_in_app`) | Only v1 basic Bridge Scopes allowed; returns `studioUrl` |
| `update_mini_app` | `appId` (required), `name?`, `description?`, `category?`, `tags?`, `scopes?`, `visibility?` (`publish`, `unpublish`, `hide`, `remove`), `showcase?`, `suggestedAction?`, `iconSvg?`, `iconClay?`, `iconImage?` | Direct mutation | Tier 2 (`in_app_only`) | Updates metadata, validates scopes, or changes visibility |
| `upload_mini_app_bundle` | `appId` (required), `manifest` (required), `html` (required), `changelog?` | Direct mutation | Tier 2 (`in_app_only`) | Runs non-verbatim, manifest, scope, size (2 MB), and CSP checks |
| `submit_mini_app_for_review` | `appId` (required), `version?`, `changelog?`, `publicCatalog?` (default `false`), `confirmed?` | **409 confirmation_required** | Tier 1 (`push_and_in_app`) | Returns `studioUrl` (and `liveUrl` when live) |

## Write Tools — Rooms & Social (5)

| Tool | Parameters | Confirmation | Tier | Notes |
| --- | --- | --- | --- | --- |
| `join_room` | `roomId` (required), `confirmed?` | **409 confirmation_required** | Tier 1 (`push_and_in_app`) | Joins public/open Room or sends join request; refuses private/blocked/closed |
| `leave_room` | `roomId` (required), `confirmed?` | **409 confirmation_required** | Tier 1 (`push_and_in_app`) | Follows owner-leave handoff or last-member close/archive rules |
| `send_room_message` | `roomId` (required), `text` (required, 1-2000 chars) | Direct mutation | Tier 1 (`push_and_in_app`) | Requires active Room seat |
| `comment_post` | `postId` (required), `content` (required, 1-2000 chars), `parentCommentId?` | Direct mutation | Tier 1 (`push_and_in_app`) | Enforces visibility, bidirectional blocks, rate limit |
| `react_post` | `postId` (required), `reaction?` (`like`, `unlike`, `toggle`) | Direct mutation | Tier 2 (`in_app_only`) | Idempotent for `like` / `unlike`; defaults to `toggle` |

## Write Tools — Account & Utility (4)

| Tool | Parameters | Confirmation | Tier | Notes |
| --- | --- | --- | --- | --- |
| `update_profile` | `username?` (3-30 chars), `displayName?` (2-80 chars), `bio?` (0-500 chars) | Direct mutation | Tier 2 (`in_app_only`) | Uses unique username claim; no Undo copy |
| `update_notification_settings` | `pushEnabled?`, `categories?`, `quietHoursEnabled?`, `quietHoursStart?`, `quietHoursEnd?`, `timeZone?` | Direct mutation | Tier 2 (`in_app_only`) | Appearance stays local in the Aksa app |
| `get_invite_link` | none | Direct mutation | Tier 3 (`activity_only`) | Returns or creates active personal invite link; does not send it |
| `report_problem` | `text` (required, 1-4000 chars) | Direct mutation | Tier 3 (`activity_only`) | Submits problem or feedback report to Aksa |

> [!NOTE] Total Tool Count
> 11 read + 2 diagnostics/analytics + 5 actions/posts + 4 mini apps + 5 rooms/social + 4 account/utility = **31 MCP tools**.

> [!TIP] Search Before Creating Actions
> Call `discover({ section: "actions", query })` before `create_action` so your agent can reuse an existing bundled Action template instead of creating a duplicate.

## Example `tools/call` (`get_action_link`)

### Request

```json
{
  "jsonrpc": "2.0",
  "id": 21,
  "method": "tools/call",
  "params": {
    "name": "get_action_link",
    "arguments": {
      "actionId": "act_morning_walk_01"
    }
  }
}
```

### Response

```json
{
  "jsonrpc": "2.0",
  "id": 21,
  "result": {
    "content": [
      {
        "type": "text",
        "text": "{\"ok\":true,\"actionId\":\"act_morning_walk_01\",\"shortUrl\":\"https://aksaspace.com/a/MWK01\",\"requiresApp\":false,\"completionMode\":\"direct\",\"proofType\":\"self_confirm\"}"
      }
    ]
  }
}
```

### Confirmation Required (`409 confirmation_required`)

Tools marked **409 confirmation_required** return a structured preview on the first call. Ask the user to confirm in plain English, then resend the same arguments with `confirmed: true`:

```json
{
  "jsonrpc": "2.0",
  "id": 22,
  "result": {
    "isError": true,
    "content": [
      {
        "type": "text",
        "text": "{\"ok\":false,\"status\":409,\"code\":\"confirmation_required\",\"summary\":\"Archive Morning Walk? History is preserved and you can create a new Action anytime.\"}"
      }
    ]
  }
}
```

```json
// Retry after explicit user confirmation
{
  "jsonrpc": "2.0",
  "id": 23,
  "method": "tools/call",
  "params": {
    "name": "archive_action",
    "arguments": {
      "actionId": "act_morning_walk_01",
      "confirmed": true
    }
  }
}
```

> [!CHECKPOINT] Checkpoint
> - Search with `discover({ section: "actions", query })` before calling `create_action`.
> - Share `shortUrl` (`https://aksaspace.com/a/<CODE>`) whenever an Action requires the Aksa app.
> - Only send `confirmed: true` after the user explicitly approves the preview summary.

## Related

- [MCP Protocol](/docs/mini-apps/reference/mcp-protocol)
- [MCP Resources And Prompts](/docs/mini-apps/reference/mcp-resources-and-prompts)
- [Agent Security](/docs/mini-apps/reference/agents-security)
- [Limits And Quotas](/docs/mini-apps/reference/limits-and-quotas)
