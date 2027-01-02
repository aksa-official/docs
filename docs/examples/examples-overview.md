---
title: Examples Overview
tab: examples
group: Overview
order: 1
pitch: Categorized, copy-paste Mini App Blueprints and executable Aksa MCP JSON-RPC recipes for all 24 proof types.
---

Whether you are building an interactive web page for people inside Aksa or automating habit check-ins with an AI agent, start here with working, copy-paste examples. Pick a **Mini App Blueprint** for a complete single-file `index.html` + `manifest.json` that passes submission checks, or an **Agent Recipe** for ready-to-run JSON-RPC calls against `POST https://aksaspace.com/api/mcp`.

> [!TIP] Start With What You Are Building
> - **Building an interactive page** that runs inside Aksa? Start with a [Mini App Blueprint](#mini-app-blueprints).
> - **Automating Actions or proofs** from an AI agent? Start with an [Agent Recipe](#agent-recipes-mcp-json-rpc).
> - **Want the full ship loop** from draft to review? Open [Build & Ship A Mini App End To End](/docs/mini-apps/examples/build-ship-a-mini-app-end-to-end).

## Quick Example (MCP JSON-RPC)

Every Agent Recipe uses standard JSON-RPC 2.0 `tools/call` envelopes against `POST https://aksaspace.com/api/mcp`:

```json
// Request
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "list_mini_apps",
    "arguments": { "limit": 5 }
  }
}

// Response
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "content": [
      {
        "type": "text",
        "text": "{\"ok\":true,\"apps\":[{\"id\":\"water-tracker\",\"status\":\"live\"}]}"
      }
    ]
  }
}
```

## Mini App Blueprints

Every blueprint uses `window.aksa.request`, declares only open developer scopes (`actions.checkin`, `calendar.write`), sets `data.network: "none"`, and passes `checkMiniAppSubmission`.

| Blueprint | Pattern | Scopes |
| --- | --- | --- |
| [Daily Check-In](/docs/mini-apps/examples/daily-check-in) | One-tap check-in, streak counter, level badge, storage | `actions.checkin` |
| [Counter](/docs/mini-apps/examples/counter) | Tap counter with daily target, progress bar, daily reset | `actions.checkin` |
| [Focus Timer](/docs/mini-apps/examples/focus-timer) | Countdown timer with pause/resume, completion-gated check-in | `actions.checkin` |
| [Daily Quiz](/docs/mini-apps/examples/daily-quiz) | Built-in question bank with answer validation and loop | `actions.checkin` |
| [Timed Reader](/docs/mini-apps/examples/timed-reader) | Sequential unit reader with minimum reading timer | `actions.checkin` |
| [Habit Tracker With Calendar](/docs/mini-apps/examples/habit-tracker-with-calendar) | Schedule device calendar reminders + habit check-in | `actions.checkin`, `calendar.write` |
| [Share Card & Weekly Review](/docs/mini-apps/examples/share-card-weekly-review) | Weekly card with `share.open` -> `clipboard.write` fallback | `actions.checkin` |

## Agent Recipes (MCP JSON-RPC)

Executable `tools/call` examples covering all 24 Aksa Action proof types, Undo policy, and `app_submission_required` handoff links (`https://aksaspace.com/a/<CODE>`).

| Recipe | Proof Types / Workflow | Mode |
| --- | --- | --- |
| [Choosing The Right Action Type](/docs/mini-apps/examples/choosing-the-right-action-type) | Decision table for all 24 proof types and aliases | Reference |
| [Confirm Family Recipes](/docs/mini-apps/examples/confirm-family-recipes) | `self_confirm`, `friend_confirm`, `call` | Direct + App |
| [Answer Family Recipes](/docs/mini-apps/examples/answer-family-recipes) | `question`/`note`/`text`, `choice`, `ai_quiz`, `recite` | Direct + App |
| [Counter Family Recipes](/docs/mini-apps/examples/counter-family-recipes) | `counter`, `steps`, `reps` | Direct |
| [Timer Family Recipes](/docs/mini-apps/examples/timer-family-recipes) | `timer`, `stopwatch`, `focus_lock`, `screen_time` | App |
| [Submit & Media Family Recipes](/docs/mini-apps/examples/submit-media-family-recipes) | `photo`, `video`, `voice_note`, `file`, `link` | Hybrid + App |
| [Timed Web & Mini App Recipes](/docs/mini-apps/examples/timed-web-mini-app-recipes) | `web` (1–30 min), `mini_app` | App |
| [Check-In Family Recipes](/docs/mini-apps/examples/check-in-family-recipes) | `location` (GPS), `qr` | App |
| [AI Agent Family Recipe](/docs/mini-apps/examples/ai-agent-family-recipe) | `ai_agent` | Direct |
| [Build & Ship A Mini App End To End](/docs/mini-apps/examples/build-ship-a-mini-app-end-to-end) | `create_mini_app` -> `upload_mini_app_bundle` -> `check_mini_app_live` -> `submit_mini_app_for_review` | 409 Flow |

> [!CHECKPOINT] Before Copying A Blueprint
> - Replace the example `manifest.id` with your own unique lowercase slug (2–48 chars).
> - Run `check_mini_app` or **App Checker** before submitting so `errors` is empty.

See also [Bridge SDK Overview](/docs/mini-apps/bridge/bridge-sdk-overview), [Aksa MCP Overview](/docs/mini-apps/guides/ai-agents-overview), and [Automatic Checks](/docs/mini-apps/reference/automatic-checks).
