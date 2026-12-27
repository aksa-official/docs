---
title: Timer Family Recipes
tab: examples
group: Agent Recipes
order: 24
pitch: Executable JSON-RPC recipes for timer, stopwatch, focus_lock, and screen_time proof types.
---

The **timer** family enforces time spent inside the Aksa mobile app. All four proof types return `completionMode: "app_required"` and hand off to `shortUrl` (`https://aksaspace.com/a/<CODE>`).

- **Endpoint:** `POST https://aksaspace.com/api/mcp`
- **Direct MCP submit:** None
- **App handoff required:** `timer`, `stopwatch`, `focus_lock`, `screen_time`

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

## Expected Handoff On `submit`

Calling `submit` on any timer proof returns `app_submission_required`:

```json
{
  "ok": false,
  "code": "app_submission_required",
  "requiresApp": true,
  "actionId": "act_mcp_example_timer",
  "proofType": "focus_lock",
  "proofFamily": "timer",
  "shortUrl": "https://aksaspace.com/a/FOCUS456",
  "instruction": "Share https://aksaspace.com/a/FOCUS456 with the user so they can open and complete this 30-min Focus Lock in Aksa."
}
```

Always share the returned `shortUrl` with the user. `create_action` itself still supports 1-tap Undo in Agent Activity.
