---
title: Cursor
tab: guides
group: AI Agents
order: 45
pitch: Add Aksa to Cursor with a Personal Access Key in mcp.json.
---

Cursor connects to Aksa as a remote MCP server. Use a Personal Access Key. Put the config in your user file, never in a project file that might be committed.

## 1. Create A Key

1. Open Aksa on your phone.
2. Go to **Settings › Account › Agent Keys**.
3. Tap **Generate Key**, then **Copy Key**. The raw `aksa_pat_...` value is shown once.

## 2. Add The Server

In `~/.cursor/mcp.json` (your user config):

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

If the file already has other servers, add the `aksa` entry next to them. Restart Cursor or reload MCP servers, then confirm Aksa is listed and its tools appear.

> [!WARNING] Do Not Commit The Key
> Do not put a real key in a project `.cursor/mcp.json`. That file is easy to commit. Keep the key in `~/.cursor/mcp.json` or in Cursor’s secret storage.

## 3. Check The Connection

Ask Cursor: “Who am I on Aksa?” It should call `get_me`. Then:

> Pin a daily 20-minute reading action in Aksa.

> Check in on my workout action.

> Report a bug with link previews.

## Disconnect

Revoke the key in Aksa under **Settings › Account › Agent Keys**, then remove the `aksa` entry from `mcp.json`. Revoking the key is what actually stops access.
