---
title: Cursor
tab: guides
group: AI Agents
order: 45
pitch: Add Aksa MCP to Cursor with .cursor/mcp.json and iterate on Mini Apps directly inside your editor.
---

Cursor connects to Aksa MCP using a Personal Access Key (`aksa_pat_...`).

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

> [!NOTE] Do Not Commit `.cursor/mcp.json`
> If you use a project-level file containing your key, keep it in `.gitignore`.

## Useful Workflows In Cursor

- **Build new Mini App:** Run the `build_mini_app` prompt so Cursor reads `aksa://docs/mini-apps/bridge-scopes` and `aksa://docs/mini-apps/starter-template`.
- **Edit live or draft app:** Ask Cursor to call `get_mini_app({ appId, includeBundle: true })`, apply your edits, bump `manifest.version`, upload via `upload_mini_app_bundle`, and run `check_mini_app_live`.
- **Fix review notes:** Run `fix_mini_app_review_feedback` with your `appId`.
