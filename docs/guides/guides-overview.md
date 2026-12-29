---
title: Guides Overview
tab: guides
group: Start Here
order: 0.5
pitch: Start by chatting with your AI agent — no coding needed — or follow the manual guides step by step.
---

Build Aksa Mini Apps by chatting with your AI agent in plain English—no coding or build toolchain required. Connect once via **Aksa mobile app -> Settings -> Connect Your Agent**, or follow the step-by-step manual guides below if you prefer writing `index.html` and `manifest.json` yourself.

## Choose Your Path

| Path | Best For | What You Need | Start With |
|---|---|---|---|
| **AI Agent (Recommended)** | Non-developers, rapid prototyping, zero setup | Aksa mobile app + Claude, ChatGPT, Cursor, or Codex | [AI Agents Overview](/docs/mini-apps/guides/ai-agents-overview) |
| **Manual Web Build** | Developers who want full control over HTML/CSS/JS | One `index.html` (`<= 2 MB`) and `manifest.json` | [Build Your First App](/docs/mini-apps/guides/build-your-first-app) |

> [!CHECKPOINT] Recommended Path
> New to Aksa Mini Apps? Start with [What Is A Mini App](/docs/mini-apps/guides/what-is-a-mini-app), then connect your agent in [AI Agents Overview](/docs/mini-apps/guides/ai-agents-overview), and verify your live bundle with [Local Testing](/docs/mini-apps/guides/local-testing).

> [!TIP] First Bridge Call Check
> When your app opens inside Aksa, read the current Action and Room with a single `context.get` call:
> ```json
> // Request
> { "jsonrpc": "2.0", "id": "ctx-1", "method": "context.get", "params": {} }
>
> // Response
> {
>   "jsonrpc": "2.0",
>   "id": "ctx-1",
>   "result": {
>     "v": "1",
>     "appId": "mini_abc123",
>     "userId": null,
>     "actionId": "act_9k2mPq7",
>     "roomId": "room_3x8vLn2"
>   }
> }
> ```

## Start Here

- [What Is A Mini App](/docs/mini-apps/guides/what-is-a-mini-app): a mini app is one self-contained HTML file that runs inside Aksa Actions.
- [Contributor Flow](/docs/mini-apps/guides/contributor-flow): five steps from connecting your AI agent to a live app.
- [Build Your First App](/docs/mini-apps/guides/build-your-first-app): start with your AI agent in plain English, or follow the manual walkthrough.

## Development Guides

- [Local Testing](/docs/mini-apps/guides/local-testing): verify your app with MCP `check_mini_app_live`, **Test On Device**, and standalone browser checks.
- [Debugging And Troubleshooting](/docs/mini-apps/guides/debugging-and-troubleshooting): the usual reasons an app misbehaves, and how to tell which one you have.
- [Developer Studio](/docs/mini-apps/guides/developer-studio): monitor agent-built apps, inspect analytics, test live links, and manage visibility.

## Patterns

- [Build A Daily Content App](/docs/mini-apps/guides/build-a-daily-content-app): build an app that shows a new unit each time the last one is finished, and checks in when it is.
- [Handle Errors Gracefully](/docs/mini-apps/guides/handle-errors-gracefully): build an app that keeps working when a call is refused, unavailable or too fast.
- [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable): give your app a level and a next unit with the shared Loop, so every visit is new.

## Growth And Distribution

- [Listing Your App](/docs/mini-apps/guides/listing-your-app): how people find your app and what in your manifest shapes the listing.
- [Review And Publishing](/docs/mini-apps/guides/review-and-publishing): what happens between Submit and Live.
- [Production Readiness](/docs/mini-apps/guides/production-readiness): a checklist to run before you submit a version people will open.

## AI Agents

- [AI Agents Overview](/docs/mini-apps/guides/ai-agents-overview): connect any AI agent via **Aksa mobile app -> Settings -> Connect Your Agent** to build Mini Apps and manage Aksa.
- [Authentication](/docs/mini-apps/guides/authentication): OAuth 2.1 browser sign-in, Personal Access Keys (`aksa_pat_...`), and Instinct Vault setup.
- [Other Clients](/docs/mini-apps/guides/codex-and-other-clients): complete OpenAI Codex CLI, `~/.codex/config.toml`, copy-paste prompts, and curl smoke test.
- [Claude](/docs/mini-apps/guides/claude): connect Claude Desktop, Claude web connectors, and Claude Code.
- [ChatGPT](/docs/mini-apps/guides/chatgpt): connect ChatGPT via browser OAuth 2.1 and start building by chatting.
- [Cursor](/docs/mini-apps/guides/cursor): configure `.cursor/mcp.json` with your Personal Access Key.
- [Grok Bot](/docs/mini-apps/guides/grok-bot): connect Grok Bot to Aksa MCP over OAuth 2.1.
- [Instinct](/docs/mini-apps/guides/instinct): connect Instinct with Vault, proactive 24-hour action tracking, instant auto-submit, and 1-tap Undo.

## Looking For Something Else?

Bridge calls are in [Bridge SDK](/docs/mini-apps/bridge/bridge-methods), exact schemas and all 42 MCP tools are in [Reference](/docs/mini-apps/reference/manifest), and Stars earnings are in [Monetization](/docs/mini-apps/monetization/monetization-and-stars).
