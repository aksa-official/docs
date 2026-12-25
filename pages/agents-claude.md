---
title: Claude
tab: guides
group: AI Agents
order: 44
pitch: Connect Claude.ai, Claude Desktop, or Claude Code to Aksa.
---

Claude can use Aksa as a custom connector. Claude.ai and Claude Desktop sign in with OAuth. Claude Code can use OAuth or a Personal Access Key.

You need an existing Aksa account.

## Claude.ai And Claude Desktop

1. Open **Customize**, then **Connectors** ([claude.ai/customize/connectors](https://claude.ai/customize/connectors)). Choose **Add**, then **Add custom connector**.
2. Enter the URL `https://aksaspace.com/api/mcp` and the name `Aksa`.
3. Keep the OAuth settings Claude detects. Aksa publishes discovery at:
   - `https://aksaspace.com/.well-known/oauth-protected-resource`
   - `https://aksaspace.com/.well-known/oauth-authorization-server`
4. Choose **Connect**. Sign in on Aksa’s page, then return to Claude.
5. In a chat, enable Aksa under tools / connectors and ask: “Who am I on Aksa?”

On a Team or Enterprise plan, an owner may need to add the connector for the organization first. Each member then connects their own Aksa account.

## Claude Code With OAuth

```shell
claude mcp add --transport http --scope user aksa https://aksaspace.com/api/mcp
```

Then run `/mcp` in Claude Code, choose **Aksa**, and **Authenticate**. Your browser opens Aksa’s sign-in page.

## Claude Code With A Personal Access Key

Generate a key in Aksa under **Settings › Account › Agent Keys**, then:

```shell
claude mcp add --transport http --scope user aksa https://aksaspace.com/api/mcp \
  --header "Authorization: Bearer aksa_pat_YOUR_KEY"
```

Prefer `--scope user` so the key stays in your user config, not in a project file that might be committed.

## Try It

> Pin a daily 20-minute reading action in Aksa.

> Check in on my workout action.

> Report a bug with link previews.

Claude can read without changing your account. Ask it to confirm before `create_action`, `create_post`, `complete_action`, or `report_problem`.

## Disconnect

In Claude, open **Connectors**, choose Aksa, then **Disconnect**. For a Personal Access Key, also revoke it in Aksa under **Settings › Account › Agent Keys**.
