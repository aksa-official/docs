---
title: MCP Resources And Prompts
tab: reference
group: Aksa MCP
order: 61
pitch: Complete reference for all 5 native Aksa MCP resources and 4 guided prompts.
---

Aksa MCP advertises `capabilities: { tools: {}, resources: {}, prompts: {} }` on `POST https://aksaspace.com/api/mcp`. AI agents can read live documentation directly via `resources/read` and launch guided multi-step workflows via `prompts/get` without hard-coding rules or templates.

## Native MCP Resources (5)

Read resources with `resources/list` and `resources/read`. All return `mimeType: "text/markdown"`.

| URI | Name | Purpose |
| --- | --- | --- |
| `aksa://docs/mini-apps` | Aksa Mini Apps Developer Docs | Full agent-ready Aksa Mini Apps developer guide and reference pages (generated from `loadDocsRemote()`). |
| `aksa://docs/mini-apps/bridge-scopes` | Aksa Mini Apps Bridge Scopes (v1) | Exact allowed v1 basic Bridge Scopes (`actions.checkin`, `calendar.write`), current Terms version, and bridge contract rules. |
| `aksa://docs/mini-apps/starter-template` | Aksa Mini App Starter Template | Responsive, dark/light-aware single-file `index.html` and `manifest.json` blueprint with `window.aksa.request` examples and Bridge error handling (`4001`, `4200`, `no_host`). |
| `aksa://docs/mcp-quickstart` | Aksa MCP Agent Quickstart | Aksa MCP workflow, authentication, confirmation, notification tiers, and tool reference. |
| `aksa://docs/action-templates` | Aksa Action Templates | Bundled Action templates and proof-type taxonomy. Read before `create_action` to benchmark proof type, cadence, and structure. |

### Example `resources/read` Request And Response

```json
{
  "jsonrpc": "2.0",
  "id": 10,
  "method": "resources/read",
  "params": {
    "uri": "aksa://docs/mini-apps/starter-template"
  }
}
```

```json
{
  "jsonrpc": "2.0",
  "id": 10,
  "result": {
    "contents": [
      {
        "uri": "aksa://docs/mini-apps/starter-template",
        "mimeType": "text/markdown",
        "text": "# Aksa Mini App Starter Template\n..."
      }
    ]
  }
}
```

> [!CHECKPOINT] Always Read Scopes Before Uploading
> Have your agent read `aksa://docs/mini-apps/bridge-scopes` before calling `create_mini_app` or `upload_mini_app_bundle` so it requests only allowed v1 scopes.

## Native MCP Prompts (4)

Invoke prompts with `prompts/list` and `prompts/get`.

| Prompt | Arguments | Purpose |
| --- | --- | --- |
| `build_mini_app` | `name?` (1-30 chars), `idea?`, `category?` | Step-by-step workflow to read `bridge-scopes` and `starter-template`, confirm terms, create draft, upload custom bundle, call `check_mini_app_live`, and submit for review. Always speaks plain English to non-developers and shares clickable `studioUrl` links. |
| `fix_mini_app_review_feedback` | `appId` (required), `goal?` | Inspects `versions[].reviewerNote` and `versions[].checks` via `get_mini_app`, explains issues, bumps `manifest.version`, re-uploads, verifies with `check_mini_app_live`, and resubmits. |
| `weekly_goal_review` | none | Calls `list_actions`, `list_rooms`, and `discover` to propose 1-3 concrete next Actions, Rooms to join, or People to connect with. |
| `suggest_from_discover` | `goal` (required) | Calls `discover({ query: goal })` to recommend the best matching Action template, up to 3 public Rooms, and People You May Know. |

### Example `prompts/get`

```json
{
  "jsonrpc": "2.0",
  "id": 11,
  "method": "prompts/get",
  "params": {
    "name": "build_mini_app",
    "arguments": {
      "name": "Daily Stretch",
      "idea": "5 gentle stretches with a Next button and check-in",
      "category": "health"
    }
  }
}
```

## Related

- [MCP Protocol](/docs/mini-apps/reference/mcp-protocol)
- [MCP Tools](/docs/mini-apps/reference/mcp-tools)
- [Agent Security](/docs/mini-apps/reference/agents-security)
