---
title: Claude
tab: guides
group: AI Agents
order: 43
pitch: Connect Claude web, Claude Desktop, or Claude Code to Aksa MCP with OAuth 2.1 or a Personal Access Key.
---

Connect Claude to build Aksa Mini Apps by chatting, review your Actions, and submit updates without writing code.

## Claude Web & Claude Desktop (OAuth 2.1)

1. Open the **Aksa mobile app -> Settings -> Connect Your Agent** and tap **Claude**.
2. In Claude, add a custom connector with URL:

```text
https://aksaspace.com/api/mcp
```

3. Complete the browser Google sign-in on Aksa and tap **Allow**. No key copy-paste is needed.

## Claude Code (CLI)

### Option A: OAuth (Recommended)

```bash
claude mcp add --transport http aksa https://aksaspace.com/api/mcp
```

Run `/mcp` inside Claude Code to complete sign-in.

### Option B: Personal Access Key

Copy a Personal Access Key (`aksa_pat_...`) from **Aksa mobile app -> Settings -> Connect Your Agent -> Other**, then run:

```bash
claude mcp add --transport http aksa https://aksaspace.com/api/mcp \
  --header "Authorization: Bearer aksa_pat_YOUR_KEY"
```

## Starter Prompt

```text
Run Aksa's build_mini_app prompt. Help me design and build a simple Mini App in plain English, read aksa://docs/mini-apps/bridge-scopes and aksa://docs/mini-apps/starter-template, and share the studioUrl at each step.
```

See [MCP Resources And Prompts](/docs/mini-apps/reference/mcp-resources-and-prompts) for all available prompts.
