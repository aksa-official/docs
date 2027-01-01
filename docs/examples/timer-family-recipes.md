---
title: Timer Family Recipes
tab: examples
group: Agent Recipes
order: 24
pitch: Executable JSON-RPC recipes for timer, stopwatch, focus_lock, and screen_time proof types.
---

The **timer** family proves time actually spent: a fixed session (`timer`), an open-ended run (`stopwatch`), a distraction-free lock (`focus_lock`), and a ceiling on app use (`screen_time`). Deep work, practice, and digital well-being all live here. Because the clock has to run on the device, every timer proof completes inside the Aksa mobile app: your agent creates the Action over MCP, then hands the person a `shortUrl` link to start (or cap) the session where the timer runs.

| Property | Value |
| --- | --- |
| Endpoint | `POST https://aksaspace.com/api/mcp` |
| Proof Types | `timer`, `stopwatch`, `focus_lock`, `screen_time` |
| Completion Mode | `app_required` for all four |
| Direct MCP `submit` | None (always app handoff) |
| App Handoff Required | `timer`, `stopwatch`, `focus_lock`, `screen_time` |

## `timer` (Pomodoro Optional)

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Deep work sprint",
      "proofType": "timer",
      "durationMinutes": 25,
      "pomodoro": { "workMinutes": 25, "restMinutes": 5, "rounds": 4 },
      "cadence": "daily"
    }
  }
}
```

## `stopwatch`

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Outdoor run",
      "proofType": "stopwatch",
      "durationMinutes": 20,
      "cadence": "daily"
    }
  }
}
```

## `focus_lock`

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Distraction-free writing",
      "proofType": "focus_lock",
      "durationMinutes": 30,
      "strict": true,
      "cadence": "daily"
    }
  }
}
```

## `screen_time`

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Keep social apps under 45 min",
      "proofType": "screen_time",
      "durationMinutes": 60,
      "maxMinutes": 45,
      "cadence": "daily"
    }
  }
}
```

### Argument Reference

| Field | Used By | Type | Notes |
| --- | --- | --- | --- |
| `durationMinutes` | all | `number` | Planned session length for `timer`, `stopwatch`, and `focus_lock`; the tracking window for `screen_time`. |
| `pomodoro` | `timer` | `object` | `{ workMinutes, restMinutes, rounds }` for a work/rest cycle. |
| `strict` | `focus_lock` | `boolean` | `true` makes leaving the app break the session. |
| `maxMinutes` | `screen_time` | `number` | The daily ceiling; staying under it completes the proof. |

## Expected Handoff On `submit`

Calling `submit` on any timer proof returns `app_submission_required`, because the clock runs in the Aksa app. This example shows the handoff for the `focus_lock` Action created above:

```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "result": {
    "ok": false,
    "code": "app_submission_required",
    "requiresApp": true,
    "actionId": "act_mcp_example_timer",
    "proofType": "focus_lock",
    "proofFamily": "timer",
    "shortUrl": "https://aksaspace.com/a/FOCUS456",
    "instruction": "Share https://aksaspace.com/a/FOCUS456 with the user so they can open and complete this 30-min Focus Lock in Aksa."
  }
}
```

If you need the handoff link later without calling `submit` again, mint it with `get_action_link({ actionId })`.

> [!NOTE] Always Share `shortUrl`
> Give the person the returned `shortUrl` link in the same reply that creates the Action. The session can only start—and only count—in the Aksa app.

> [!TIP] Match The Timer To The Habit
> Use `pomodoro` for study sprints, `strict: true` for writing sessions that need teeth, and `screen_time` when the win is doing *less*. Picking the wrong shape makes the habit feel rigged.

> [!NOTE] 1-Tap Undo
> `create_action` is a Tier 1 (`push_and_in_app`) write with **1-tap Undo** in **Settings -> Agent Activity**. The in-app session itself is recorded by Aksa, not by your agent.

> [!CHECKPOINT] Before You Ship
> - Confirm you reuse an existing `actionId` from `list_actions` before creating a duplicate timer.
> - Share the `shortUrl` immediately—timers are time-sensitive, and a stale link defeats the habit.
> - Set `durationMinutes` to something the person can actually finish today, not an aspirational number.

If your agent's key was revoked or expired, every call returns JSON-RPC error `-32001` until a new key is issued—see [Agent Security](/docs/mini-apps/reference/agent-security).

See also [Choosing The Right Action Type](/docs/mini-apps/examples/choosing-the-right-action-type), [Check-In Family Recipes](/docs/mini-apps/examples/check-in-family-recipes), [Timed Web & Mini App Recipes](/docs/mini-apps/examples/timed-web-mini-app-recipes), and [MCP Tools](/docs/mini-apps/reference/mcp-tools).
