---
title: Other Clients
slug: codex-and-other-clients
tab: guides
group: AI Agents
order: 47
pitch: Complete OpenAI Codex setup, ~/.codex/config.toml, end-to-end Mini App build loop, copy-paste prompts, and curl smoke test.
---

OpenAI **Codex** (and any Streamable HTTP MCP client) connects directly to Aksa MCP so you can build, inspect, edit, check, and submit Mini Apps from your terminal or editor. Aksa MCP is the same door every AI agent uses: a JSON-RPC 2.0 endpoint (a standard request-and-reply format) at `https://aksaspace.com/api/mcp`, with **42 bounded tools** and native documentation resources your agent can read before writing a single line.

| Property | Value |
|---|---|
| Auth method | Personal Access Key (`aksa_pat_...`) |
| Server URL | `https://aksaspace.com/api/mcp` |
| Client config | `codex mcp add` or `~/.codex/config.toml` |
| Works for | Codex CLI and any Streamable HTTP MCP client |

## Quick Setup With Codex

### 1. Get Your Personal Access Key

1. Open the **Aksa mobile app -> Settings -> Connect Your Agent**.
2. Tap **Other** and copy your Personal Access Key (`aksa_pat_...`).

### 2. Add Aksa To Codex

Option A — using the Codex CLI:

```bash
export AKSA_MCP_TOKEN="aksa_pat_YOUR_KEY"
codex mcp add aksa --url https://aksaspace.com/api/mcp --bearer-token-env-var AKSA_MCP_TOKEN
```

Option B — edit `~/.codex/config.toml`:

```toml
[mcp_servers.aksa]
url = "https://aksaspace.com/api/mcp"
http_headers = { Authorization = "Bearer aksa_pat_YOUR_KEY" }
```

> [!WARNING] Keep Your Key Private
> Store `aksa_pat_...` in your shell environment, secret manager, or local `~/.codex/config.toml` only. Never commit it to git or paste it into public chats. Revoke anytime in **Aksa mobile app -> Settings -> Connect Your Agent -> Connected**.

## Recommended First Reads For Codex

Once connected, Codex should read these native MCP resources before generating any Mini App:

1. `aksa://docs/mini-apps` — full Mini Apps developer docs and rules.
2. `aksa://docs/mini-apps/bridge-scopes` — exact allowed v1 basic Bridge Scopes (`actions.checkin`, `calendar.write`) and current Terms version.
3. `aksa://docs/mini-apps/starter-template` — responsive, dark/light-aware single-file `index.html` and `manifest.json` blueprint with `window.aksa.request` examples and error handling (`4001`, `4200`, `no_host`).

## End-To-End Mini App Build & Iteration Loop

Codex runs the entire Mini App lifecycle through Aksa MCP:

1. **Create draft (`create_mini_app`):** First call returns `409 confirmation_required` with the Developer Terms summary. Confirm with an explicit yes, then resend with `confirmed: true`. Returns a clickable `studioUrl`.
2. **Upload bundle (`upload_mini_app_bundle`):** Sends a customized `manifest` + single self-contained `html` (under 2 MB). Runs automatic validation checks and returns any `checks.errors` or `checks.warnings`.
3. **Inspect & edit existing code (`get_mini_app`):** Call `get_mini_app({ appId, includeBundle: true })` (with optional `version`) to retrieve `bundleSource` (`{ version, html, manifest }`, capped at 2 MB), edit it, bump `manifest.version`, and re-upload.
4. **Check live readiness (`check_mini_app_live`):** Call `check_mini_app_live({ appId })` to inspect registry status, bundle checks, age rating, and canonical links before or after launch.
5. **Submit for review (`submit_mini_app_for_review`):** First call returns `409 confirmation_required` (`publicCatalog` defaults to `false`). Confirm with an explicit yes, then resend with `confirmed: true`.

> [!WARNING] Never Confirm On The User's Behalf
> `create_mini_app` and `submit_mini_app_for_review` return `409 confirmation_required` until you resend with `confirmed: true`. Show the summary to the person and wait for an explicit yes—confirming silently is a reviewable security violation. See [Agent Security](/docs/mini-apps/reference/agents-security) and the full [Build & Ship A Mini App End To End](/docs/mini-apps/examples/build-ship-a-mini-app-end-to-end) walkthrough.

## Copy-Paste Prompts

### For Non-Developers (Plain English)

```text
Using Aksa MCP, run the build_mini_app prompt.
Read aksa://docs/mini-apps/bridge-scopes and aksa://docs/mini-apps/starter-template first.
I want to build a Mini App called "Daily Stretch" that guides me through 5 gentle stretches (with a simple Next button and progress bar) and lets me check in to my Aksa Action.
Speak to me in plain English, handle all technical files yourself, ask before creating or submitting, and share the clickable studioUrl at every step.
```

### For Developers (Full Lifecycle & Iteration)

```text
Inspect my existing Mini App "glass-counter" using get_mini_app({ appId: "glass-counter", includeBundle: true }).
Add a daily reset button with a dark/light aware confirmation bar, keep all scripts self-contained with addEventListener (no inline handlers), bump manifest.version, upload via upload_mini_app_bundle, verify with check_mini_app_live, and stop at the confirmation summary for submit_mini_app_for_review.
```

## Smoke Test With curl

Verify connectivity and authentication from any terminal:

```bash
# 1. Initialize MCP session
curl -sS https://aksaspace.com/api/mcp \
  -H "Authorization: Bearer aksa_pat_YOUR_KEY" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"curl","version":"0"}}}'

# 2. List all 42 tools
curl -sS https://aksaspace.com/api/mcp \
  -H "Authorization: Bearer aksa_pat_YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'

# 3. Verify connected account
curl -sS https://aksaspace.com/api/mcp \
  -H "Authorization: Bearer aksa_pat_YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"get_me","arguments":{}}}'
```

### What A Successful Result Looks Like

Tool results arrive as JSON text inside `result.content`; your client shows it as a string you can parse:

```json
{
  "jsonrpc": "2.0",
  "id": 3,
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

Abbreviated example. A `401` instead means the key is missing, expired, or revoked—re-copy it from the Aksa app.

For all 42 tools, 24 Aksa proof types, curated `/a/<CODE>` shortlinks, and schemas, see [MCP Tools](/docs/mini-apps/reference/mcp-tools).

> [!CHECKPOINT] Confirm A `200 OK` From `get_me`
> Before running write tools like `create_mini_app` or `upload_mini_app_bundle`, verify that step 3 returns your expected Aksa user object and not a `401` error.

## Related

- [Authentication](/docs/mini-apps/ai-agents/agents-authentication) — Personal Access Keys and OAuth 2.1 tokens.
- [MCP Tools](/docs/mini-apps/reference/mcp-tools) — All 42 tools with parameters, confirmation rules, and tiers.
- [MCP Protocol](/docs/mini-apps/reference/mcp-protocol) — Envelope format, `409 confirmation_required`, errors, and rate limits.
- [MCP Resources And Prompts](/docs/mini-apps/reference/mcp-resources-and-prompts) — The five resources and four guided prompts.
- [Build & Ship A Mini App End To End](/docs/mini-apps/examples/build-ship-a-mini-app-end-to-end) — Every envelope from `create_mini_app` to review.
- [Agent Security](/docs/mini-apps/reference/agents-security) — Threat model and revocation.
