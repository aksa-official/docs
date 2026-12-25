---
title: create_post
tab: reference
group: AI Agents
order: 47
pitch: Publish a post on the authenticated user's Aksa feed.
---

Creates an activity post as the authenticated user. Ask the person to confirm the caption before you publish.

| Property | Value |
|---|---|
| Access | Write |
| Idempotent | No |

## Parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `caption` | string | Yes | Post text, 1 to 2000 characters. |
| `goalTitle` | string | No | Goal or Action title, up to 140 characters. Defaults to `Activity`. |
| `primitiveType` | string | No | `submit`, `answer`, `counter`, `timer`, `check_in`, or `confirm`. Defaults to `check_in`. |

## Result

| Field | Type | Description |
|---|---|---|
| `post.id` | string | The new post id. |
| `post.caption` | string | The caption that was stored. |
| `post.goalTitle` | string | The goal title. |
| `post.primitiveType` | string | The primitive type. |
| `post.createdAtMs` | number | Creation time in milliseconds. |

## Example Prompt

> Post on Aksa that I finished today’s reading.

## Notes

- A post is visible according to the account’s usual feed rules. Do not publish private details the person did not ask to share.
- To log Action progress, prefer [`check_in_action`](/docs/mini-apps/reference/check-in-action) so the post is tied to the Action.
