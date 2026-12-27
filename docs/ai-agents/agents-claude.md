---
title: Claude
tab: guides
group: AI Agents
order: 43
pitch: Connect Claude web, Claude Desktop, or Claude Code to Aksa MCP with OAuth 2.1 or a Personal Access Key.
---

Claude connects to Aksa MCP over Streamable HTTP so you can build Mini Apps, inspect Actions, and review feedback directly from Claude Web, Claude Desktop, or Claude Code.

| Client | Recommended Auth | Server URL |
| --- | --- | --- |
| Claude Web | OAuth 2.1 | `https://aksaspace.com/api/mcp` |
| Claude Desktop | OAuth 2.1 | `https://aksaspace.com/api/mcp` |
| Claude Code (CLI) | OAuth 2.1 or Personal Access Key | `https://aksaspace.com/api/mcp` |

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

> [!WARNING] Keep Your Key Out Of Git
> Never paste `aksa_pat_...` into committed project files or shared chats. Revoke anytime in **Aksa mobile app -> Settings -> Connect Your Agent -> Connected**.

## Starter Prompt

```text
Run Aksa's build_mini_app prompt. Help me design and build a simple Mini App in plain English, read aksa://docs/mini-apps/bridge-scopes and aksa://docs/mini-apps/starter-template, and share the studioUrl at each step.
```

See [MCP Resources And Prompts](/docs/mini-apps/reference/mcp-resources-and-prompts) for all available prompts.

## Related

- [Authentication](/docs/mini-apps/ai-agents/agents-authentication)
- [MCP Tools](/docs/mini-apps/reference/mcp-tools)
- [Agent Security](/docs/mini-apps/reference/agents-security)
