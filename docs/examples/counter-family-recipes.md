---
title: Counter Family Recipes
tab: examples
group: Agent Recipes
order: 23
pitch: Executable JSON-RPC recipes for counter, steps, and reps proof types (all MCP direct).
---

The **counter** family tracks numeric progress: a free-form count (`counter`), a daily step goal (`steps`), or sets and reps at the gym (`reps`). Numbers are the friendliest proof type for an agent—when the person tells your agent "I walked 10,420 steps" or logs eight glasses of water, the agent can record the proof directly over MCP with no handoff to the Aksa app at all.

| Property | Value |
| --- | --- |
| Endpoint | `POST https://aksaspace.com/api/mcp` |
| Proof Types | `counter`, `steps`, `reps` |
| Completion Mode | `mcp_direct` for all three |
| Direct MCP `submit` | Yes (`count` or `value`) |
| App Handoff Required | None |

## `counter` — Generic Numeric Target

### Create Action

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

### Expected Response

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "ok": true,
    "actionId": "act_mcp_example_counter",
    "shortUrl": "https://aksaspace.com/a/WATER88"
  }
}
```

### Submit Progress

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

### Expected Response

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "result": {
    "ok": true,
    "actionId": "act_mcp_example_counter",
    "postId": "post_mcp_example_counter",
    "url": "https://aksaspace.com/post/post_mcp_example_counter"
  }
}
```

## `steps` — Daily Step Goal

### Create Action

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

### Submit Progress

Submit with `value` or `count`—both are accepted:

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

### Expected Response

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "result": {
    "ok": true,
    "actionId": "act_mcp_example_steps",
    "postId": "post_mcp_example_steps",
    "url": "https://aksaspace.com/post/post_mcp_example_steps"
  }
}
```

## `reps` — Sets & Exercise Reps

### Create Action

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

### Submit Progress

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "submit",
    "arguments": {
      "actionId": "act_mcp_example_reps",
      "caption": "3 sets of 10 push-ups done.",
      "count": 30
    }
  }
}
```

### Expected Response

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "result": {
    "ok": true,
    "actionId": "act_mcp_example_reps",
    "postId": "post_mcp_example_reps",
    "url": "https://aksaspace.com/post/post_mcp_example_reps"
  }
}
```

### Argument Reference

| Field | Used By | Type | Notes |
| --- | --- | --- | --- |
| `target` | all | `number` | The daily goal, in `unit` units. |
| `unit` | all | `string` | Label shown on the card, for example `"glasses"`, `"steps"`, `"reps"`. |
| `countMode` | `counter`, `reps` | `string` | `"target"` counts toward the goal; `"sets"` tracks sets and reps. |
| `sets` / `repsPerSet` | `reps` | `number` | Planned sets and reps per set when `countMode: "sets"`. |
| `exercise` | `reps` | `string` | Short machine name such as `push_up`. |
| `count` / `value` | `submit` | `number` | The number the person reports; the final total for the day. |

> [!NOTE] 1-Tap Undo
> Both `create_action` and `submit` are Tier 1 (`push_and_in_app`) writes with **1-tap Undo** in **Settings -> Agent Activity**.

> [!TIP] Submit The Final Total Once
> Record one `submit` with the day's final number instead of a `submit` for every glass or set. The count is the proof—extra submissions just add noise to the person's activity feed.

> [!WARNING] Report Real Numbers Only
> Log the count the person actually reports. Automated or inflated counts violate the rule against fake check-ins and can be reversed—see [Developer Policy](/docs/mini-apps/policies/developer-policy).

> [!CHECKPOINT] Before You Ship
> - Confirm you reuse an existing `actionId` from `list_actions` instead of creating the same habit twice.
> - Send a `number` for `count`/`value`—a string like `"8"` is not a valid numeric proof.
> - Ask which number to record when the person's report is ambiguous ("about 9,000? exactly 9,400?").

If your agent's key was revoked or expired, every call returns JSON-RPC error `-32001` until a new key is issued—see [Agent Security](/docs/mini-apps/reference/agent-security).

See also [Choosing The Right Action Type](/docs/mini-apps/examples/choosing-the-right-action-type), [Confirm Family Recipes](/docs/mini-apps/examples/confirm-family-recipes), [Timer Family Recipes](/docs/mini-apps/examples/timer-family-recipes), and [MCP Tools](/docs/mini-apps/reference/mcp-tools).
