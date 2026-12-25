---
title: list_posts
tab: reference
group: AI Agents
order: 48
pitch: List the authenticated user's recent Aksa posts.
---

Returns the authenticated user’s recent posts, newest first.

| Property | Value |
|---|---|
| Access | Read-only |
| Idempotent | Yes |

## Parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `limit` | integer | No | 1 to 50. Defaults to 20. |

## Result

| Field | Type | Description |
|---|---|---|
| `posts` | array | Recent posts. |

Each post:

| Field | Type | Description |
|---|---|---|
| `id` | string | Post id. |
| `caption` | string | Post text. |
| `goalTitle` | string | Goal or Action title. |
| `primitiveType` | string | Primitive type. |
| `actionId` | string or null | Linked Action, if any. |
| `createdAtMs` | number or null | Creation time in milliseconds. |

## Example Prompt

> Show my recent Aksa posts.

## Notes

- This lists the signed-in user’s posts, not the global feed.
- Use `limit` when the person asks for a short recap.
