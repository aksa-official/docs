---
title: Check-In Family Recipes
tab: examples
group: Agent Recipes
order: 27
pitch: Executable JSON-RPC recipes for GPS location check-ins and QR code scans.
---

The **check_in** family verifies physical presence using GPS (`location`) or a scannable code (`qr`). Both require the Aksa mobile app when GPS or QR scanning is active.

- **Endpoint:** `POST https://aksaspace.com/api/mcp`
- **Direct MCP submit:** Only when `requireGps: false` on a non-QR `check_in`
- **App handoff required:** `location` (with `requireGps: true`, the default) and `qr`

## `location` — GPS Check-In

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Arrive at library study desk",
      "proofType": "location",
      "placeName": "Central Library",
      "requireGps": true,
      "cadence": "weekdays"
    }
  }
}
```

### Expected Handoff On `submit`

```json
{
  "ok": false,
  "code": "app_submission_required",
  "requiresApp": true,
  "actionId": "act_mcp_example_loc",
  "proofType": "location",
  "proofFamily": "check_in",
  "shortUrl": "https://aksaspace.com/a/LOCATE42",
  "instruction": "Share https://aksaspace.com/a/LOCATE42 with the user so they can open and complete this GPS check-in required in Aksa."
}
```

## `qr` — QR Code Scan Check-In

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "create_action",
    "arguments": {
      "title": "Scan studio attendance QR",
      "proofType": "qr",
      "placeName": "Morning Studio Front Desk",
      "cadence": "daily"
    }
  }
}
```

Calling `submit` returns `app_submission_required` with `shortUrl` (`https://aksaspace.com/a/<CODE>`). Always share that link with the user so they can scan the QR code in the Aksa app.

**Undo:** `create_action` supports 1-tap Undo in Agent Activity.
