---
title: Reference Overview
tab: reference
group: Manifest And Checks
order: 0.5
pitch: Exact rules for manifest.json, automatic checks, security, error codes, quotas, and the Aksa MCP specification.
---

Use the Reference section to look up exact schemas, limits, error codes, and security boundaries. For walkthroughs and patterns, start in [Guides](/docs/mini-apps/guides/guides-overview).

> [!NOTE] Exact Source Of Truth
> All field limits, error codes, and MCP tool names in this section match the live server validators. When an automatic check or bridge call fails, compare the returned code directly against these tables.

## Quick Lookup

| Question | Go To |
| --- | --- |
| Why did my submission fail validation? | [Automatic Checks](/docs/mini-apps/reference/automatic-checks) |
| What does error `4001`, `4200`, or `4290` mean? | [Error Codes](/docs/mini-apps/reference/error-codes) |
| How large can my bundle or stored value be? | [Limits And Quotas](/docs/mini-apps/reference/limits-and-quotas) |
| Which fields are allowed in `manifest.json`? | [Manifest](/docs/mini-apps/reference/manifest) |
| How does my AI agent call Aksa tools? | [MCP Protocol](/docs/mini-apps/reference/mcp-protocol) |

### Standard Bridge Error Envelope

When a Bridge call fails, the host returns a JSON-RPC 2.0 error object with a numeric `code` and readable `message`:

```json
// Request
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "actions.checkIn",
  "params": { "actionId": "act_9k2mPq7", "score": 1 }
}

// Error Response
{
  "jsonrpc": "2.0",
  "id": 1,
  "error": {
    "code": 4001,
    "message": "Permission denied for scope actions.checkin"
  }
}
```

> [!TIP] Handle Errors By Code
> Branch on the numeric `error.code` rather than matching the `message` string. Full retry and fallback guidance is in [Error Codes](/docs/mini-apps/reference/error-codes).

## Manifest And Checks

- [Manifest](/docs/mini-apps/reference/manifest): every field of `manifest.json` and the rules the automatic checks enforce.
- [Automatic Checks](/docs/mini-apps/reference/automatic-checks): every error and warning the submit checks can raise, and how to fix it.

## Security And Identity

- [Security Rules](/docs/mini-apps/reference/security-rules): the CSP, network and storage rules the host enforces on every app.
- [User Identity And Email](/docs/mini-apps/reference/user-identity-and-email): how user ids stay pseudonymous and when an email is shared with you.

## Runtime

- [Error Codes](/docs/mini-apps/reference/error-codes): every error a bridge call can fail with, and how to handle it.
- [Limits And Quotas](/docs/mini-apps/reference/limits-and-quotas): every size, count and rate limit in one table.

## Aksa MCP

- [MCP Tools](/docs/mini-apps/reference/mcp-tools): complete reference for all 42 Aksa MCP tools, confirmation rules, notification tiers, and Undo eligibility.
- [MCP Resources And Prompts](/docs/mini-apps/reference/mcp-resources-and-prompts): all 5 native MCP resources and 4 guided prompts with arguments and examples.
- [MCP Protocol](/docs/mini-apps/reference/mcp-protocol): Streamable HTTP JSON-RPC 2.0, `409 confirmation_required`, 3-tier Agent Notifications, 90-day Agent Activity, error codes, and rate limits.
- [Agent Security](/docs/mini-apps/reference/agent-security): key handling, revocation via **Settings -> Connect Your Agent**, 1-tap Undo, visibility enforcement, and v1 Bridge scope boundaries.

## Looking For A Method?

Bridge calls and their scopes are in the [Bridge SDK](/docs/mini-apps/bridge/bridge-methods) section.
