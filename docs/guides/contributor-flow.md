---
title: Contributor Flow
tab: guides
group: Start Here
order: 2
pitch: Five steps from connecting your AI agent to a live app.
---

1. **Connect your AI agent:** Open the **Aksa mobile app -> Settings -> Connect Your Agent** and connect Codex, Claude, ChatGPT, Cursor, Grok Bot, or Instinct (see [AI Agents Overview](/docs/mini-apps/guides/ai-agents-overview)). Basic apps can submit right away. Sensitive scopes (`profile.*`, `location.foreground`, `health.read`, `contacts.pick`, `photos.pick`, `notifications`, `camera`) are not open yet for any developer: We are opening sensitive permissions step by step. For now apps can use check-in and calendar. Verification will matter when they open.
2. **Describe your idea (or build by hand):** Ask your connected AI agent to run the `build_mini_app` prompt and describe what you want in plain English. Your agent creates the draft, writes a custom `index.html` and `manifest.json` (up to 2 MB), and calls `upload_mini_app_bundle`. Prefer manual files? Follow [Build Your First App](/docs/mini-apps/guides/build-your-first-app).
3. **Check & iterate:** Your agent automatically runs `check_mini_app_live` to verify bundle validity, scopes, and readiness, and can load existing code anytime with `get_mini_app({ appId, includeBundle: true })`. Once live, open **Test On Device** in [Developer Studio](/developers/apps) to scan the QR code on your phone.
4. **Submit:** Confirm the agent's proposal (`submit_mini_app_for_review` asks for explicit confirmation and defaults `publicCatalog` to `false`). Upload your logo in Developer Studio (a square PNG, JPEG or WebP, at least 256×256 px) when listing. Passing checks move the version to **in review**.
5. **Review, publish & manage:** An Aksa admin approves or rejects with a note, and approved versions publish to **live**. From **Applications -> App -> Settings** in [Developer Studio](/developers/apps), you can edit listing metadata or icon without submitting new code, toggle **Show In Public Catalog**, **Withdraw From Review**, **Unpublish App**, **Publish Live**, or **Remove App**, and test live serving with **Test On Device** or MCP `check_mini_app_live`.
