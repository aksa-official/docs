---
title: What Is A Mini App
tab: guides
group: Start Here
order: 1
pitch: A mini app is a single self-contained HTML file that runs inside Aksa.
---

**Build Mini Apps Just By Chatting With Your AI Agent — No Coding Needed.** Connect Codex, Claude, ChatGPT, Cursor, Grok Bot, or Instinct via **Aksa mobile app -> Settings -> Connect Your Agent**, describe your idea in plain English, and your agent builds, validates, checks live readiness, and submits your Mini App for you.

Under the hood, a mini app is a single self-contained HTML file (`index.html`, up to 2 MB). Inside Aksa it is served on the isolated origin `https://apps.aksaspace.com/app/<id>` and talks to Aksa through the Aksa Bridge (`window.aksa`). The host adds `window.aksa` before your first script runs, inside Aksa only: see [When `window.aksa` Exists](/docs/mini-apps/bridge/bridge-sdk-overview#when-windowaksa-exists). Public share links live on `https://aksaspace.com/app/<id>`.

## How Users Find Your App

1. **Action `[Page]` picker:** A person creates an Action, taps the **`[Page]`** token, and selects your app from **Suggested Mini Apps**. Aksa pre-fills the link and the Action defaults you suggested (`action.title` and `action.minMinutes`).
2. **Public Catalog (`/apps`):** **Show In Public Catalog** (under **Applications -> Settings**) is controlled per app. For apps created via MCP, `publicCatalog` defaults to `false` unless you explicitly opt in; turn the switch on when you want your live, age-rated app listed on `https://aksaspace.com/apps` and `https://aksaspace.com/apps/<id>`.
3. **Universal link & Rooms:** Share links point to `https://aksaspace.com/app/<id>` (never share `apps.aksaspace.com`). When opened from an Action or installed in a Room, your app receives `actionId` and `roomId` via `context.get`.
4. **Check In:** Calling `actions.checkIn` posts a completion check-in to the Action's Room once `action.minMinutes` have elapsed.
