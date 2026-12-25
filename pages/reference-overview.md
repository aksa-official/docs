---
title: Reference Overview
tab: reference
group: Manifest And Checks
order: 0.5
pitch: The precise rules: the manifest, the checks, the security limits, errors and quotas.
---

The reference is for looking things up. It states the rules exactly; the guides explain how to work with them.

## Manifest And Checks

- [Manifest](/docs/mini-apps/reference/manifest): every field of `manifest.json` and the rules the automatic checks enforce.
- [Automatic Checks](/docs/mini-apps/reference/automatic-checks): every error and warning the submit checks can raise, and how to fix it.

## Security And Identity

- [Security Rules](/docs/mini-apps/reference/security-rules): the CSP, network and storage rules the host enforces on every app.
- [User Identity And Email](/docs/mini-apps/reference/user-identity-and-email): how user ids stay pseudonymous and when an email is shared with you.

## Runtime

- [Error Codes](/docs/mini-apps/reference/error-codes): every error a bridge call can fail with, and how to handle it.
- [Limits And Quotas](/docs/mini-apps/reference/limits-and-quotas): every size, count and rate limit in one table.

## Bridge Contract

Every manifest targets Bridge Version `1` (`bridge.version: 1`). See [Bridge SDK Overview](/docs/mini-apps/bridge/bridge-sdk-overview) and [bridge.version](/docs/mini-apps/bridge/bridge-version) for current host support.

## AI Agents

- [MCP Tools](/docs/mini-apps/reference/mcp-tools): every Aksa MCP tool, whether it reads or writes, and where the full contract lives.
- [MCP Protocol](/docs/mini-apps/reference/mcp-protocol): Streamable HTTP, JSON-RPC 2.0, errors and rate limits.
- [Agent Security](/docs/mini-apps/reference/agent-security): how to store, rotate and revoke agent credentials.
- Tools: [get_me](/docs/mini-apps/reference/get-me), [list_actions](/docs/mini-apps/reference/list-actions), [create_action](/docs/mini-apps/reference/create-action), [check_in_action](/docs/mini-apps/reference/check-in-action), [complete_action](/docs/mini-apps/reference/complete-action), [create_post](/docs/mini-apps/reference/create-post), [list_posts](/docs/mini-apps/reference/list-posts), [report_problem](/docs/mini-apps/reference/report-problem).

## Looking For A Method?

Bridge calls and their scopes are in the [Bridge SDK](/docs/mini-apps/bridge/bridge-methods) section.
