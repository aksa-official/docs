---
title: Submit & Media Family Recipes
tab: examples
group: Agent Recipes
order: 25
pitch: Executable JSON-RPC recipes for photo, video, voice_note, file, and link proof types.
---

The **submit** media family attaches external artifacts or media captures to an Action proof. `link` and non-camera-locked `photo` are `hybrid` (MCP direct with URL, or submit in the Aksa app). Camera-locked `photo`, `video`, `voice_note`, and `file` require the Aksa mobile app.

- **Endpoint:** `POST https://aksaspace.com/api/mcp`
- **Hybrid (MCP direct with URL):** `link` (`url`), `photo` (`photoUrl` when `requireCamera` is false)
- **App handoff required:** camera-locked `photo`, `video`, `voice_note`, `file`

## `photo` — Hybrid Or Camera-Locked

Create a standard photo Action (accepts `photoUrl` via MCP or mobile upload):

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Cook a home-cooked meal",
      "proofType": "photo",
      "source": "all",
      "requireCamera": false,
      "cadence": "daily"
    }
  }
}
```

Submit directly with `photoUrl`:

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "submit",
    "arguments": {
      "actionId": "act_mcp_example_photo",
      "caption": "Lunch prepped at home.",
      "photoUrl": "https://images.example.com/meal.jpg"
    }
  }
}
```

Set `"source": "camera"` and `"requireCamera": true` to lock capture to the live camera in the Aksa app. That mode returns `app_submission_required` with `shortUrl`.

## `link` — Hybrid URL Proof

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Ship one PR or design link",
      "proofType": "link",
      "cadence": "weekdays"
    }
  }
}
```

Submit directly with `url`:

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "submit",
    "arguments": {
      "actionId": "act_mcp_example_link",
      "caption": "Opened docs rebuild PR.",
      "url": "https://github.com/aksa-official/aksa/pull/123"
    }
  }
}
```

## `video`, `voice_note`, `file` — App Handoff

```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Record 60-second speaking practice",
      "proofType": "voice_note",
      "cadence": "daily"
    }
  }
}
```

Use `"proofType": "video"` or `"proofType": "file"` with the same shape. Calling `submit` returns:

```json
{
  "ok": false,
  "code": "app_submission_required",
  "requiresApp": true,
  "actionId": "act_mcp_example_voice",
  "proofType": "voice_note",
  "proofFamily": "submit",
  "shortUrl": "https://aksaspace.com/a/VOICE789",
  "instruction": "Share https://aksaspace.com/a/VOICE789 with the user so they can open and complete this Voice note proof required in Aksa."
}
```

**Undo:** `create_action` and direct `submit` (`link` / non-camera `photo`) support 1-tap Undo in Agent Activity.
