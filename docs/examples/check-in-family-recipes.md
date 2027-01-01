---
title: Check-In Family Recipes
tab: examples
group: Agent Recipes
order: 27
pitch: Executable JSON-RPC recipes for GPS location check-ins and QR code scans.
---

The **check_in** family verifies physical presence: GPS proves you are at a place (`location`), and a scannable code proves you reached a specific spot (`qr`). Use this family when "being there" is the whole habit—the library desk, the gym front desk, the studio door. The phone is the sensor, so both proof types finish in the Aksa mobile app: your agent creates the Action over MCP, then hands the person a `shortUrl` link to complete the check-in where the GPS fix or camera actually lives.

| Property | Value |
| --- | --- |
| Endpoint | `POST https://aksaspace.com/api/mcp` |
| Proof Types | `location`, `qr` |
| Completion Mode | `app_required` (GPS or the camera lives in the phone) |
| Direct MCP `submit` | Only when `requireGps: false` on a non-QR `check_in` |
| App Handoff Required | `location` (with `requireGps: true`, the default) and `qr` |

## `location` — GPS Check-In

### Create Action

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
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "ok": false,
    "code": "app_submission_required",
    "requiresApp": true,
    "actionId": "act_mcp_example_loc",
    "proofType": "location",
    "proofFamily": "check_in",
    "shortUrl": "https://aksaspace.com/a/LOCATE42",
    "instruction": "Share https://aksaspace.com/a/LOCATE42 with the user so they can open and complete this GPS check-in required in Aksa."
  }
}
```

## `qr` — QR Code Scan Check-In

### Create Action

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

### Expected Handoff On `submit`

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "result": {
    "ok": false,
    "code": "app_submission_required",
    "requiresApp": true,
    "actionId": "act_mcp_example_qr",
    "proofType": "qr",
    "proofFamily": "check_in",
    "shortUrl": "https://aksaspace.com/a/SCANQR77",
    "instruction": "Share https://aksaspace.com/a/SCANQR77 with the user so they can open and complete this QR code scan required in Aksa."
  }
}
```

### Argument Reference

| Field | Type | Notes |
| --- | --- | --- |
| `placeName` | `string` | Human-readable place the person will recognize, for example "Central Library". |
| `requireGps` | `boolean` | Defaults to `true` for `location`; `false` allows a direct MCP submit without a GPS fix. |
| `cadence` | `string` | `daily`, `weekdays`, or `weekly`. |

> [!WARNING] Never Fake The Check-In
> Never mark a location or QR check-in complete on the person's behalf. The proof must come from the phone's GPS or camera—fabricated check-ins violate the fake-check-in rule and can be reversed. See [Developer Policy](/docs/mini-apps/policies/developer-policy).

> [!NOTE] Always Share `shortUrl`
> Whenever `submit` returns `app_submission_required`, give the person the returned `shortUrl` link in the same reply. The check-in can only be completed in the Aksa app.

> [!TIP] Mint The Link Later With `get_action_link`
> If you created the Action earlier and lost the handoff link, call `get_action_link({ actionId })` to get the same curated `shortUrl` without calling `submit` again.

> [!CHECKPOINT] Before You Ship
> - Confirm you reuse an existing `actionId` from `list_actions` before creating a duplicate check-in.
> - Share the `shortUrl` immediately—presence proofs are time-sensitive, and a stale link defeats the habit.
> - Keep `requireGps: true` unless the person explicitly asked for a no-GPS variant.

If your agent's key was revoked or expired, every call returns JSON-RPC error `-32001` until a new key is issued—see [Agent Security](/docs/mini-apps/reference/agent-security).

See also [Choosing The Right Action Type](/docs/mini-apps/examples/choosing-the-right-action-type), [Timer Family Recipes](/docs/mini-apps/examples/timer-family-recipes), [Timed Web & Mini App Recipes](/docs/mini-apps/examples/timed-web-mini-app-recipes), and [MCP Tools](/docs/mini-apps/reference/mcp-tools).
