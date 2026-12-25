---
title: check_in_action
tab: reference
group: AI Agents
order: 45
pitch: Log activity or a check-in on an Action.
---

Reports progress on one Action. AI Agent Actions publish or update today’s session card. Other Actions get a progress post and stay unverified until [`complete_action`](/docs/mini-apps/reference/complete-action) or a proof in the Aksa app.

| Property | Value |
|---|---|
| Access | Write |
| Idempotent | No |

## Parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `actionId` | string | Yes | Action id from [`list_actions`](/docs/mini-apps/reference/list-actions). |
| `summary` | string | No | One-line note, up to 280 characters. |
| `durationMinutes` | integer | No | 1 to 480. Used for AI Agent Actions. Defaults to 5 when omitted. |
| `steps` | integer | No | 1 to 50. Used for AI Agent Actions. Defaults to 1 when omitted. |
| `agentName` | string | No | Name shown on an AI Agent check-in, up to 40 characters. |
| `timeZone` | string | No | IANA time zone, up to 100 characters. Used to pick the local day. |

## Result

AI Agent Action:

| Field | Type | Description |
|---|---|---|
| `ok` | boolean | `true` on success. |
| `kind` | string | `ai_agent`. |
| `actionId` | string | The Action. |
| `dayKey` | string | Local day, `YYYY-MM-DD`. |
| `postId` | string | The published session post. |
| `completedRunsCount` | number | Runs logged today. |
| `durationMinutes` | number | Minutes logged today. |

Other Actions:

| Field | Type | Description |
|---|---|---|
| `ok` | boolean | `true` on success. |
| `kind` | string | `progress`. |
| `actionId` | string | The Action. |
| `postId` | string | The progress post. |
| `verified` | boolean | `false`. A progress check-in does not mark the Action done. |

## Example Prompt

> Check in on my workout action. I trained for 40 minutes.

## Notes

- Call [`list_actions`](/docs/mini-apps/reference/list-actions) first and match the Action by title.
- A missing Action returns an error: `Action not found.`
- Check-in is not completion. For text or confirm Actions, call `complete_action` when the person says they are done.
