---
title: get_me
tab: reference
group: AI Agents
order: 42
pitch: Read the authenticated user's Aksa profile and streak.
---

Returns the Aksa account that owns the current OAuth session or Personal Access Key. Use it to confirm the connection before any write.

| Property | Value |
|---|---|
| Access | Read-only |
| Idempotent | Yes |

## Parameters

None. Send no `arguments`, or an empty object.

## Result

| Field | Type | Description |
|---|---|---|
| `uid` | string | The Aksa user id. |
| `displayName` | string | Display name. |
| `handleSlug` | string | Public handle, or empty. |
| `photoURL` | string | Profile photo URL, or empty. |
| `bio` | string | Bio, or empty. |
| `streak` | number | Current streak. |

## Example Prompt

> Who am I on Aksa?

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": { "name": "get_me", "arguments": {} }
}
```

## Notes

- If this call returns `401`, the key or OAuth token is missing, wrong, or revoked.
- Do not treat `uid` as something to publish. Prefer `displayName` and `handleSlug` when talking to the person.
