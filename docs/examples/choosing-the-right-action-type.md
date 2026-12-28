---
title: Choosing The Right Action Type
tab: examples
group: Agent Recipes
order: 20
pitch: Decision table mapping all 24 Aksa Action proof types to MCP direct submit vs. mobile app handoff.
---

Think of an **Action proof type** as the way someone proves they finished a habit—whether by tapping a button, logging a number, uploading a photo, or running a timer. Some proof types can be completed directly by an AI agent over MCP, while others need the Aksa mobile app so a camera, timer, or location sensor can verify the work.

Before calling `create_action`, benchmark against `discover({ section: "actions", query })` and deduplicate against `list_actions`. Then pick the proof type whose verification level matches the habit.

Every MCP write goes to `POST https://aksaspace.com/api/mcp` with JSON-RPC 2.0. `create_action` and direct `submit` execute in **1 step** with **1-tap Undo** in Agent Activity.

> [!NOTE] Direct Submit vs. App Handoff
> Use `mcp_direct` types when an agent already has the proof (like a count, short note, or completed digest). Use `app_required` types when the person must do something on their phone (like running a timer or scanning a QR code).

## Proof Type Decision Table

| Family | Proof Type | Completion Mode | Direct MCP `submit`? | App Handoff (`app_submission_required`)? | Recipe Page |
| --- | --- | --- | --- | --- | --- |
| Confirm | `self_confirm` | `mcp_direct` | Yes | No | [Confirm Family Recipes](/docs/mini-apps/examples/confirm-family-recipes) |
| Confirm | `friend_confirm` | `app_required` | No | Yes (`/a/<CODE>`) | [Confirm Family Recipes](/docs/mini-apps/examples/confirm-family-recipes) |
| Confirm | `call` | `app_required` | No | Yes (`/a/<CODE>`) | [Confirm Family Recipes](/docs/mini-apps/examples/confirm-family-recipes) |
| Answer | `question` (`note`, `text`) | `mcp_direct` | Yes (`note`) | No | [Answer Family Recipes](/docs/mini-apps/examples/answer-family-recipes) |
| Answer | `choice` | `mcp_direct` | Yes (`choice` / `choices`) | No | [Answer Family Recipes](/docs/mini-apps/examples/answer-family-recipes) |
| Answer | `ai_quiz` | `app_required` | No | Yes (`/a/<CODE>`) | [Answer Family Recipes](/docs/mini-apps/examples/answer-family-recipes) |
| Answer | `recite` | `app_required` | No | Yes (`/a/<CODE>`) | [Answer Family Recipes](/docs/mini-apps/examples/answer-family-recipes) |
| Counter | `counter` | `mcp_direct` | Yes (`count` / `value`) | No | [Counter Family Recipes](/docs/mini-apps/examples/counter-family-recipes) |
| Counter | `steps` | `mcp_direct` | Yes (`count` / `value`) | No | [Counter Family Recipes](/docs/mini-apps/examples/counter-family-recipes) |
| Counter | `reps` | `mcp_direct` | Yes (`count` / `value`) | No | [Counter Family Recipes](/docs/mini-apps/examples/counter-family-recipes) |
| Timer | `timer` | `app_required` | No | Yes (`/a/<CODE>`) | [Timer Family Recipes](/docs/mini-apps/examples/timer-family-recipes) |
| Timer | `stopwatch` | `app_required` | No | Yes (`/a/<CODE>`) | [Timer Family Recipes](/docs/mini-apps/examples/timer-family-recipes) |
| Timer | `focus_lock` | `app_required` | No | Yes (`/a/<CODE>`) | [Timer Family Recipes](/docs/mini-apps/examples/timer-family-recipes) |
| Timer | `screen_time` | `app_required` | No | Yes (`/a/<CODE>`) | [Timer Family Recipes](/docs/mini-apps/examples/timer-family-recipes) |
| Submit | `photo` (default) | `hybrid` | Yes (`photoUrl`) | Only if `requireCamera: true` | [Submit & Media Family Recipes](/docs/mini-apps/examples/submit-media-family-recipes) |
| Submit | `link` | `hybrid` | Yes (`url`) | No | [Submit & Media Family Recipes](/docs/mini-apps/examples/submit-media-family-recipes) |
| Submit | `video` | `app_required` | No | Yes (`/a/<CODE>`) | [Submit & Media Family Recipes](/docs/mini-apps/examples/submit-media-family-recipes) |
| Submit | `voice_note` | `app_required` | No | Yes (`/a/<CODE>`) | [Submit & Media Family Recipes](/docs/mini-apps/examples/submit-media-family-recipes) |
| Submit | `file` | `app_required` | No | Yes (`/a/<CODE>`) | [Submit & Media Family Recipes](/docs/mini-apps/examples/submit-media-family-recipes) |
| Submit | `web` | `app_required` | No | Yes (`/a/<CODE>`) | [Timed Web & Mini App Recipes](/docs/mini-apps/examples/timed-web-mini-app-recipes) |
| Submit | `mini_app` | `app_required` | No | Yes (`/a/<CODE>`) | [Timed Web & Mini App Recipes](/docs/mini-apps/examples/timed-web-mini-app-recipes) |
| Check-In | `location` | `app_required` | No | Yes (`/a/<CODE>`) | [Check-In Family Recipes](/docs/mini-apps/examples/check-in-family-recipes) |
| Check-In | `qr` | `app_required` | No | Yes (`/a/<CODE>`) | [Check-In Family Recipes](/docs/mini-apps/examples/check-in-family-recipes) |
| AI Agent | `ai_agent` | `mcp_direct` | Yes | No | [AI Agent Family Recipe](/docs/mini-apps/examples/ai-agent-family-recipe) |

## Quick Rules

- **Always share `shortUrl`** (`https://aksaspace.com/a/<CODE>`) whenever `submit` returns `code: "app_submission_required"` or when `get_action_link` reports `requiresApp: true`.
- **Undo policy:** `create_action` and direct `submit` are Tier 1 (`push_and_in_app`) with 1-tap Undo in Agent Activity.
- **Aliases accepted by `create_action`:** `article` / `web_reading` / `reading` -> `web`, `miniapp` -> `mini_app`, `voice` -> `voice_note`, `url` -> `link`, `image` -> `photo`, `answer` -> `question`, `pomodoro` -> `timer`, `gps` -> `location`, `confirm` / `check_in` -> `self_confirm`.
