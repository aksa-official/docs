---
title: Contributor Flow
tab: guides
group: Start Here
order: 2
pitch: Five steps from connecting your AI agent to a live app.
---

The shortest path from idea to a live mini app is a loop you run with your AI agent: connect it once, describe what you want in plain English, let it check its own work, confirm the submission, and manage the result from Developer Studio. No coding is required at any step.

| Step | You do | Your agent does | Result |
| --- | --- | --- | --- |
| 1. Connect | Open **Aksa mobile app -> Settings -> Connect Your Agent** and connect Codex, Claude, ChatGPT, Cursor, Grok Bot, or Instinct | Picks up the Aksa MCP tools | An agent that can act on your behalf |
| 2. Describe | Say your idea in plain English | Runs the `build_mini_app` prompt, creates the draft, writes a custom `index.html` and `manifest.json` (up to 2 MB), and calls `upload_mini_app_bundle` | A draft app exists |
| 3. Check & iterate | Ask *"Check if my Mini App is ready to go live"* | Runs `check_mini_app_live`; reloads current code any time with `get_mini_app({ appId, includeBundle: true })` | Clean checks — then scan **Test On Device** in [Developer Studio](/developers/apps) |
| 4. Submit | Read the proposal and confirm | Calls `submit_mini_app_for_review` (asks for your explicit confirmation; `publicCatalog` defaults to `false`) | Your version moves to **in review** |
| 5. Review & manage | Watch the **Versions** timeline in the Studio | — | An Aksa admin approves or rejects with a note; approved versions publish to **live** |

> [!NOTE] Which Scopes Are Open Today
> Basic apps can submit right away, using `actions.checkin` and `calendar.write`. Sensitive scopes (`profile.*`, `location.foreground`, `health.read`, `contacts.pick`, `photos.pick`, `notifications`, `camera`) are not open yet for any developer — we are opening sensitive permissions step by step, and developer verification will matter when they open. See [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes).

> [!TIP] Prefer To Build By Hand?
> Every step above has a manual path: write `index.html` and `manifest.json` yourself and follow [Build Your First App](/docs/mini-apps/guides/build-your-first-app). The checks and review treat both paths identically.

> [!TIP] A Rejected Version Is Final
> Reusing a version number is rejected. When a review comes back with a note, fix the app and submit the **next** version number — never the same one twice. Your agent can bump `manifest.version` for you during step 3.

Before you confirm step 4, make sure of three things:

> [!CHECKPOINT] Ready To Submit
> - `check_mini_app_live` returns no errors for your app.
> - A listing logo is ready to upload in Developer Studio (a square PNG, JPEG or WebP, at least 256×256 px) — a new app cannot be submitted without one.
> - You have decided about **Show In Public Catalog**: off by default via MCP, so opt in deliberately if you want the app on `/apps`.

After approval, everything you can change without new code lives under **Applications -> App -> Settings** in [Developer Studio](/developers/apps): edit listing metadata or the icon, toggle **Show In Public Catalog**, **Withdraw From Review**, **Unpublish App** / **Publish Live**, or **Remove App** — and test live serving with **Test On Device** or MCP `check_mini_app_live`. What happens inside review itself is covered in [Review And Publishing](/docs/mini-apps/guides/review-and-publishing).

## Related

- [AI Agents Overview](/docs/mini-apps/guides/ai-agents-overview) — How agent connections work.
- [Build Your First App](/docs/mini-apps/guides/build-your-first-app) — The manual, file-by-file path.
- [Local Testing](/docs/mini-apps/guides/local-testing) — What `check_mini_app_live` covers and browser previews.
- [Review And Publishing](/docs/mini-apps/guides/review-and-publishing) — The review lifecycle in detail.
- [Listing Your App](/docs/mini-apps/guides/listing-your-app) — Making the listing earn its clicks.
