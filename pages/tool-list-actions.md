---
title: list_actions
tab: reference
group: AI Agents
order: 43
pitch: List the user's standalone Actions, including status and proof family.
---

Returns every standalone Action the authenticated user owns. The tool takes no filter arguments. After the list returns, the agent can filter by `status`, `visibility`, `cadence`, or `proofFamily`.

| Property | Value |
|---|---|
| Access | Read-only |
| Idempotent | Yes |

## Parameters

None. Send no `arguments`, or an empty object.

## Result

| Field | Type | Description |
|---|---|---|
| `actions` | array | The user’s standalone Actions. |

Each Action:

| Field | Type | Description |
|---|---|---|
| `id` | string | Pass this as `actionId` to `check_in_action` or `complete_action`. |
| `title` | string | Action title. |
| `description` | string | Description, or empty. |
| `cadence` | object | How often the Action repeats. New MCP Actions default to daily. |
| `visibility` | string | `private`, `friends`, or `public`. |
| `status` | string | Current Action status. |
| `stats` | object | Progress stats stored on the Action. |
| `proofFamily` | string | Proof family, such as `confirm`, `photo`, `timer`, or `ai_agent`. Empty if unset. |
| `updatedAtMs` | number | Last update time in milliseconds. |

## Example Prompt

> List my Aksa Actions and tell me which ones are still open.

## Notes

- Call this before `check_in_action` or `complete_action`. Do not guess an `actionId`.
- If `proofFamily` is `photo`, `timer`, or a GPS check-in, the Action must be completed in the Aksa mobile app.
- This tool lists standalone Actions. It does not list every Room Action in the app.
