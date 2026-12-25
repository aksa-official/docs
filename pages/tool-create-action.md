---
title: create_action
tab: reference
group: AI Agents
order: 44
pitch: Create a new standalone Action in Aksa.
---

Creates a standalone Action on the authenticated user’s account. Title is required. New Actions default to private and daily.

| Property | Value |
|---|---|
| Access | Write |
| Idempotent | No |

## Parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `title` | string | Yes | 1 to 140 characters. |
| `description` | string | No | Up to 1000 characters. |
| `visibility` | string | No | `private`, `friends`, or `public`. Defaults to `private`. |

## Result

| Field | Type | Description |
|---|---|---|
| `action` | object | The created Action, in the same shape as [`list_actions`](/docs/mini-apps/reference/list-actions). |

## Example Prompt

> Pin a daily 20-minute reading action in Aksa.

A good agent call:

```json
{
  "name": "create_action",
  "arguments": {
    "title": "Read for 20 minutes",
    "description": "Daily reading. Check in after each session.",
    "visibility": "private"
  }
}
```

## Notes

- Creating an Action does not check it in. Call [`check_in_action`](/docs/mini-apps/reference/check-in-action) after the person does the activity.
- Ask before creating a public Action. The default is private.
- Title is required. An empty title is refused.
