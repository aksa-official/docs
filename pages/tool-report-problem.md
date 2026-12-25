---
title: report_problem
tab: reference
group: AI Agents
order: 49
pitch: Submit a bug report or feedback directly to Aksa.
---

Sends a problem report or feedback to the Aksa team. Use it only when the person asks, and only with text they approved.

| Property | Value |
|---|---|
| Access | Write |
| Idempotent | No |

## Parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `text` | string | Yes | Report text, 1 to 4000 characters. |

## Result

| Field | Type | Description |
|---|---|---|
| `id` | string | The report id. |
| `ok` | boolean | `true` when the report was stored. |

## Example Prompt

> Report a bug with link previews.

A good agent call includes what happened, where, and what the person expected:

```json
{
  "name": "report_problem",
  "arguments": {
    "text": "Link previews on posts show the URL but not the article title or image. Expected the preview card to include both. Happens on aksaspace.com post links."
  }
}
```

## Notes

- Show the person the report text before sending it.
- Do not include a Personal Access Key, password, or another person’s private data.
- This tool is for Aksa product feedback. It is not a public post. Use [`create_post`](/docs/mini-apps/reference/create-post) when the person wants to publish.
