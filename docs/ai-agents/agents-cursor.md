---
title: Cursor
tab: guides
group: AI Agents
order: 46
pitch: Add Aksa MCP to Cursor with .cursor/mcp.json and iterate on Mini Apps directly inside your editor.
---

Cursor connects to Aksa MCP over Streamable HTTP using a Personal Access Key (`aksa_pat_...`). Add the server once in global or project MCP config to create, edit, and validate Mini Apps directly inside your editor.

| Property | Value |
| --- | --- |
| Auth method | Personal Access Key (`aksa_pat_...`) |
| Global config | `~/.cursor/mcp.json` |
| Project config | `.cursor/mcp.json` (git-ignored) |
| Server URL | `https://aksaspace.com/api/mcp` |

## Setup

1. Open the **Aksa mobile app -> Settings -> Connect Your Agent**.
2. Tap **Other** and copy your Personal Access Key.
3. Add Aksa to `~/.cursor/mcp.json` (global) or `.cursor/mcp.json` (project):

```json
{
  "mcpServers": {
    "aksa": {
      "url": "https://aksaspace.com/api/mcp",
      "headers": {
        "Authorization": "Bearer aksa_pat_YOUR_KEY"
      }
    }
  }
}
```

> [!WARNING] Do Not Commit `.cursor/mcp.json`
> If you use a project-level file containing your key, keep it in `.gitignore`. Revoke anytime in **Aksa mobile app -> Settings -> Connect Your Agent -> Connected**.

## Verify The Connection

Before building anything, confirm Cursor can reach Aksa MCP. Run this from your terminal (or ask Cursor to run it) to exercise the same endpoint:

```bash
curl -sS https://aksaspace.com/api/mcp \
  -H "Authorization: Bearer aksa_pat_YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_me","arguments":{}}}'
```

A working setup returns your connected account as JSON text inside `result.content` (abbreviated):

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "content": [
      {
        "type": "text",
        "text": "{\"ok\":true,\"username\":\"yourname\"}"
      }
    ]
  }
}
```

An HTTP `401` means the key is missing, expired, or revoked—re-copy it from the Aksa app.

## Useful Workflows In Cursor

| Goal | What to ask Cursor | Tools involved |
|---|---|---|
| Build a new Mini App | "Run the `build_mini_app` prompt for my idea" | `build_mini_app` prompt, `create_mini_app`, `upload_mini_app_bundle` |
| Edit a live or draft app | "Open my app `<appId>` and change …" | `get_mini_app`, `upload_mini_app_bundle`, `check_mini_app_live` |
| Fix review notes | "Fix the reviewer feedback on `<appId>`" | `fix_mini_app_review_feedback` |

- **Build new Mini App:** Run the `build_mini_app` prompt so Cursor reads `aksa://docs/mini-apps/bridge-scopes` and `aksa://docs/mini-apps/starter-template`.
- **Edit live or draft app:** Ask Cursor to call `get_mini_app({ appId, includeBundle: true })`, apply your edits, bump `manifest.version`, upload via `upload_mini_app_bundle`, and run `check_mini_app_live`.
- **Fix review notes:** Run `fix_mini_app_review_feedback` with your `appId`.

> [!TIP] Keep Iterations Small
> After each edit round, have Cursor run `check_mini_app_live` before uploading again. Small, verified increments are much easier for a reviewer to approve than one large rewrite.

## If Something Goes Wrong

| Symptom | Cause | Fix |
|---|---|---|
| HTTP `401` | Key missing, expired, or revoked | Re-copy the key in **Settings -> Connect Your Agent** and update `mcp.json`. |
| `409 confirmation_required` | The tool needs explicit approval (for example `create_mini_app`) | Cursor must show you the summary and resend with `confirmed: true` only after you say yes. |
| HTTP `429` | Rate limit exceeded | Wait, then retry; avoid burst calls. |
| Unknown tool error | Outdated tool list | Ask Cursor to refresh `tools/list`—Aksa currently exposes 42 tools. |

> [!CHECKPOINT] Ready To Build?
> You copied the key into `~/.cursor/mcp.json` or a git-ignored project file, `get_me` returns your account, and you know Cursor will ask before creating or submitting anything.

## Related

- [Authentication](/docs/mini-apps/ai-agents/agents-authentication) — Personal Access Keys and OAuth 2.1 tokens.
- [MCP Tools](/docs/mini-apps/reference/mcp-tools) — All 42 tools with parameters and confirmation rules.
- [MCP Protocol](/docs/mini-apps/reference/mcp-protocol) — Envelope format, errors, and rate limits.
- [MCP Resources And Prompts](/docs/mini-apps/reference/mcp-resources-and-prompts) — Resources and guided prompts.
- [Build & Ship A Mini App End To End](/docs/mini-apps/examples/build-ship-a-mini-app-end-to-end) — Every envelope from creation to review.
- [Agent Security](/docs/mini-apps/reference/agents-security) — Threat model and revocation.
