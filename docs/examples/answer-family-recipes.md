---
title: Answer Family Recipes
tab: examples
group: Agent Recipes
order: 22
pitch: Executable JSON-RPC recipes for question, note, text, choice, ai_quiz, and recite proof types.
---

The **answer** family verifies reflection and recall: written answers (`question`, `note`, `text`), a quick pick from options (`choice`), an AI-generated quiz (`ai_quiz`), and a spoken recitation check (`recite`). These proof types turn "did you actually think about it today?" into something checkable—your agent can collect the answer in chat and record it directly over MCP for written and multiple-choice proofs, while `ai_quiz` and `recite` finish inside the Aksa app.

| Property | Value |
| --- | --- |
| Endpoint | `POST https://aksaspace.com/api/mcp` |
| Proof Types | `question`, `note`, `text`, `choice`, `ai_quiz`, `recite` |
| Completion Mode | `question`/`note`/`text`/`choice`: `mcp_direct` · `ai_quiz`, `recite`: `app_required` |
| Direct MCP `submit` | `question`, `note`, `text`, `choice` |
| App Handoff Required | `ai_quiz`, `recite` (share the returned `shortUrl`) |

## `question` / `note` / `text` — Written Answer

### Create Action

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Daily gratitude note",
      "proofType": "question",
      "prompt": "What are 3 things you are grateful for today?",
      "minWords": 5,
      "cadence": "daily",
      "visibility": "private"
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
    "actionId": "act_mcp_example_q",
    "shortUrl": "https://aksaspace.com/a/GRATID5"
  }
}
```

`note` and `text` map to the same `question` proof configuration (`family: "answer"`). Submit directly with `note`:

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "submit",
    "arguments": {
      "actionId": "act_mcp_example_q",
      "caption": "Morning gratitude reflection",
      "note": "Grateful for good sleep, morning coffee, and a focused team."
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
    "actionId": "act_mcp_example_q",
    "postId": "post_mcp_example_q",
    "url": "https://aksaspace.com/post/post_mcp_example_q"
  }
}
```

### Argument Reference

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `prompt` | `string` | No | The question the person answers each day. |
| `minWords` | `number` | No | Minimum length of the written answer. |
| `note` | `string` | `submit` | The person's written answer, quoted as they gave it. |
| `visibility` | `string` | No | `private` keeps journaling answers out of feeds. |

## `choice` — Single Or Multiple Selection

### Create Action

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Daily energy check",
      "proofType": "choice",
      "prompt": "How is your energy level?",
      "options": ["High", "Medium", "Low"],
      "multiple": false,
      "cadence": "daily"
    }
  }
}
```

### Submit Progress

Submit with `choice`, or `choices` (an array) when the Action was created with `multiple: true`:

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "submit",
    "arguments": {
      "actionId": "act_mcp_example_choice",
      "caption": "Energy logged: High",
      "choice": "High"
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
    "actionId": "act_mcp_example_choice",
    "postId": "post_mcp_example_choice",
    "url": "https://aksaspace.com/post/post_mcp_example_choice"
  }
}
```

## `ai_quiz` — App Handoff

```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Spanish vocab quiz",
      "proofType": "ai_quiz",
      "prompt": "Translate 5 common travel phrases",
      "options": ["Airport", "Train", "Ticket", "Hotel"],
      "cadence": "daily"
    }
  }
}
```

Calling `submit` on an `ai_quiz` Action returns `app_submission_required`, because the quiz is generated and taken inside the Aksa app:

```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "result": {
    "ok": false,
    "code": "app_submission_required",
    "requiresApp": true,
    "actionId": "act_mcp_example_quiz",
    "proofType": "ai_quiz",
    "proofFamily": "answer",
    "shortUrl": "https://aksaspace.com/a/QUIZ421",
    "instruction": "Share https://aksaspace.com/a/QUIZ421 with the user so they can open and complete this AI quiz required in Aksa."
  }
}
```

## `recite` — Voice Recitation Check (App Handoff)

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Memorize opening paragraph",
      "proofType": "recite",
      "prompt": "Recite the target passage clearly",
      "targetText": "Small daily progress compounds into lasting mastery.",
      "minScore": 0.85,
      "cadence": "daily"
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
    "ok": false,
    "code": "app_submission_required",
    "requiresApp": true,
    "actionId": "act_mcp_example_recite",
    "proofType": "recite",
    "proofFamily": "answer",
    "shortUrl": "https://aksaspace.com/a/RECITE88",
    "instruction": "Share https://aksaspace.com/a/RECITE88 with the user so they can open and complete this Voice recitation check required in Aksa."
  }
}
```

> [!NOTE] One Proof, Three Names
> `question`, `note`, and `text` configure the same written-answer proof. Pick the one that reads best in your agent's prompt and use it consistently, then submit with `note`.

> [!TIP] Ask Before You Write
> Collect the person's answer in chat first, then submit it. A written proof should be the person's words—your agent records them, it does not compose them.

> [!NOTE] Always Share `shortUrl`
> For `ai_quiz` and `recite`, give the person the returned `shortUrl` link. The quiz and the voice check can only be completed in the Aksa app.

> [!CHECKPOINT] Before You Ship
> - Confirm `choice` submissions match the exact `options` strings from `create_action`.
> - Use `multiple: true` and the `choices` array together—never send `choices` to a single-select Action.
> - Keep `visibility: "private"` for journal-style prompts until the person opts into sharing.

If your agent's key was revoked or expired, every call returns JSON-RPC error `-32001` until a new key is issued—see [Agent Security](/docs/mini-apps/reference/agent-security).

See also [Choosing The Right Action Type](/docs/mini-apps/examples/choosing-the-right-action-type), [Confirm Family Recipes](/docs/mini-apps/examples/confirm-family-recipes), [Submit & Media Family Recipes](/docs/mini-apps/examples/submit-media-family-recipes), and [MCP Tools](/docs/mini-apps/reference/mcp-tools).
