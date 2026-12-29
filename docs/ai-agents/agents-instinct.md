---
title: Instinct
tab: guides
group: AI Agents
order: 45
pitch: Connect Instinct via Vault for proactive 24-hour action tracking, instant auto-submit, and 1-tap Undo.
---

**Instinct** connects to Aksa MCP over Streamable HTTP using your private Vault key — enabling proactive habit tracking with full transparency and **1-tap Undo**.

## Vault Setup

1. Open the **Aksa mobile app -> Settings -> Connect Your Agent**.
2. Tap **Instinct**. Aksa copies your Personal Access Key (`aksa_pat_...`) to your clipboard and opens a private setup message that **never** includes the raw key.
3. Paste the key into Instinct's Vault when prompted so Instinct authenticates requests to `POST https://aksaspace.com/api/mcp` securely.

## Proactive 24-Hour Action Tracking & Instant Auto-Submit

Instinct is designed to keep your Aksa progress up to date without interrupting you for every routine check-in:

1. Instinct scans your last 24 hours of completed activities.
2. Before creating anything new, it benchmarks against `discover({ section: "actions", query })` (and `aksa://docs/action-templates`) and deduplicates against `list_actions`.
3. It calls `create_action` in **1 step** (no `409 confirmation_required` gate; supports all 24 Aksa proof types including `mini_app` and 1-30 min timed `web` articles) and immediately calls `submit` with `actionId` to record proof.
4. Direct MCP proofs return canonical URLs (`https://aksaspace.com/action/<id>` and `https://aksaspace.com/post/<id>`). If a proof requires the Aksa app, `submit` returns `app_submission_required` with a curated `shortUrl` (`https://aksaspace.com/a/<CODE>`) — or call `get_action_link` anytime to mint it.

## Notifications & 1-Tap Undo

Every proactive write sends you a clear mobile push notification titled **Instinct** (for example: *"Instinct created 'Morning Walk'"* or *"Instinct submitted proof for 'Morning Walk' · Verified"*) and records an entry in **Agent Activity** (90-day history).

If anything looks wrong, open **Aksa mobile app -> Settings -> Agent Activity** and tap **Undo** to reverse a created Action or submission in one tap.

## Actions That Still Require Confirmation

Instinct always asks for your explicit yes (`409 confirmation_required`) before:

- `create_mini_app`
- `submit_mini_app_for_review`
- `archive_action`
- `create_room`
- `join_room`

> [!NOTE] Revoking Access
> Disconnect Instinct anytime in **Aksa mobile app -> Settings -> Connect Your Agent -> Connected**. All historical entries remain visible in **Agent Activity** for 90 days.

## Related

- [Authentication](/docs/mini-apps/ai-agents/agents-authentication)
- [MCP Tools](/docs/mini-apps/reference/mcp-tools)
- [Agent Security](/docs/mini-apps/reference/agents-security)
