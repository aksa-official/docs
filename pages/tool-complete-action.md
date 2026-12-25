---
title: complete_action
tab: reference
group: AI Agents
order: 46
pitch: Mark a text or confirm Action done. Photo, timer and GPS proofs stay in the Aksa app.
---

Submits a proof note and asks the server to verify the Action. This is for text and confirm Actions, and for AI Agent Actions after a check-in today.

> [!WARNING] Device Proofs Stay In The App
> Photo, timer, and GPS proof Actions must be completed in the Aksa mobile app. An agent note cannot mark them done. The same is true of other device-only proofs such as video, voice note, file, screen time, and focus lock.

| Property | Value |
|---|---|
| Access | Write |
| Idempotent | Yes, for the same Action and day once a verdict exists |

## Parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `actionId` | string | Yes | Action id from [`list_actions`](/docs/mini-apps/reference/list-actions). |
| `note` | string | Yes | Proof note, 1 to 500 characters. |
| `timeZone` | string | No | IANA time zone, up to 100 characters. |
| `dayKey` | string | No | Local day as `YYYY-MM-DD`. Defaults to today in `timeZone`. |

## Result

| Field | Type | Description |
|---|---|---|
| `ok` | boolean | `true` on success. |
| `actionId` | string | The Action. |
| `postId` | string | The proof or session post. |
| `verdict` | string | `verified_done` when the server accepts the proof. |
| `alreadyDone` | boolean | Present when the Action was already done for that day. |
| `kind` | string | `ai_agent` for AI Agent Actions. |

## Example Prompt

> Mark my reading Action done. I finished chapter 4.

## Errors

| Message | What to do |
|---|---|
| `Action not found.` | Call `list_actions` and use a real id. |
| `This Action needs a GPS check-in in the Aksa app. An agent note cannot mark it done.` | Ask the person to finish it in Aksa. |
| `This Action needs proof captured in the Aksa app. An agent note cannot mark it done.` | Photo, timer, and other device proofs stay in the app. |
| `Check in this AI Agent Action today before marking it done.` | Call [`check_in_action`](/docs/mini-apps/reference/check-in-action) first. |

## Notes

- `complete_action` never flips an Action to done by itself without the server verdict path.
- Ask the person to confirm the note before you send it. The note is stored as the proof.
