---
title: Counter Family Recipes
tab: examples
group: Agent Recipes
order: 23
pitch: Executable JSON-RPC recipes for counter, steps, and reps proof types (all MCP direct).
---

The **counter** family tracks numeric progress (`counter`, `steps`, `reps`). All three support direct MCP submission with 1-tap Undo.

- **Endpoint:** `POST https://aksaspace.com/api/mcp`
- **Direct MCP submit:** `counter`, `steps`, `reps` (all `mcp_direct`)
- **App handoff required:** None

## `counter` — Generic Numeric Target

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Drink 8 glasses of water",
      "proofType": "counter",
      "target": 8,
      "unit": "glasses",
      "countMode": "target",
      "cadence": "daily"
    }
  }
}
```

Submit progress using `count`:

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "submit",
    "arguments": {
      "actionId": "act_mcp_example_counter",
      "caption": "Logged 8 glasses of water.",
      "count": 8
    }
  }
}
```

## `steps` — Daily Step Goal

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Walk 10,000 steps",
      "proofType": "steps",
      "target": 10000,
      "unit": "steps",
      "cadence": "daily"
    }
  }
}
```

Submit with `value` or `count`:

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "submit",
    "arguments": {
      "actionId": "act_mcp_example_steps",
      "caption": "Hit 10,420 steps today.",
      "value": 10420
    }
  }
}
```

## `reps` — Sets & Exercise Reps

```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Morning push-ups",
      "proofType": "reps",
      "target": 30,
      "unit": "reps",
      "countMode": "sets",
      "sets": 3,
      "repsPerSet": 10,
      "exercise": "push_up",
      "cadence": "daily"
    }
  }
}
```

### Expected Result

```json
{
  "ok": true,
  "actionId": "act_mcp_example_reps",
  "postId": "post_mcp_example_reps",
  "url": "https://aksaspace.com/post/post_mcp_example_reps"
}
```

**Undo:** Both `create_action` and `submit` support 1-tap Undo in Agent Activity.
