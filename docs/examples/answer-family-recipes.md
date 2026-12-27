---
title: Answer Family Recipes
tab: examples
group: Agent Recipes
order: 22
pitch: Executable JSON-RPC recipes for question, note, text, choice, ai_quiz, and recite proof types.
---

The **answer** family verifies reflection or recall. Written answers (`question`, `note`, `text`) and multiple-choice (`choice`) can be submitted directly via MCP. `ai_quiz` and `recite` require the Aksa mobile app.

- **Endpoint:** `POST https://aksaspace.com/api/mcp`
- **Direct MCP submit:** `question`, `note`, `text`, `choice`
- **App handoff required:** `ai_quiz`, `recite`

## `question` / `note` / `text` — Written Answer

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

**Undo:** Both calls support 1-tap Undo in Agent Activity.

## `choice` — Single Or Multiple Selection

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

Submit with `choice` (or `choices` array when `multiple: true`):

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

Calling `submit` returns `app_submission_required` with `shortUrl` (`https://aksaspace.com/a/<CODE>`).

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

Expected `submit` response:

```json
{
  "ok": false,
  "code": "app_submission_required",
  "requiresApp": true,
  "actionId": "act_mcp_example_recite",
  "proofType": "recite",
  "proofFamily": "answer",
  "shortUrl": "https://aksaspace.com/a/RECITE88",
  "instruction": "Share https://aksaspace.com/a/RECITE88 with the user so they can open and complete this Voice recitation check required in Aksa."
}
```
