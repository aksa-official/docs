# Aksa Mini Apps: Developer Guide

> [!NOTE] Platform Status
> Stage 3 Mini Apps host (`https://apps.aksaspace.com`) and Stage 4 Stars are configured for production, with 15 official starter mini apps in `mini-apps/` and the shared runtime in `mini-apps/_shared/aksa-mini.js`.

**Build Mini Apps Just By Chatting With Your AI Agent — No Coding Needed.** Connect Codex, Claude, ChatGPT, Cursor, Grok Bot, or Instinct via **Aksa mobile app -> Settings -> Connect Your Agent**, describe your idea in plain English, and your agent builds, validates, checks live readiness, and submits your Mini App for you.

Under the hood, a mini app is a single self-contained HTML file (`index.html`, up to 2 MB). Inside Aksa it is served on the isolated origin `https://apps.aksaspace.com/app/<id>` and talks to Aksa through the Aksa Bridge (`window.aksa`). The host adds `window.aksa` before your first script runs, inside Aksa only: see [When `window.aksa` Exists](/docs/mini-apps/bridge/bridge-sdk-overview#when-windowaksa-exists). Public share links live on `https://aksaspace.com/app/<id>`.

## How users find your app

1. **Action `[Page]` picker:** A person creates an Action, taps the **`[Page]`** token, and selects your app from **Suggested Mini Apps**. Aksa pre-fills the link and the Action defaults you suggested (`action.title` and `action.minMinutes`).
2. **Public Catalog (`/apps`):** **Show In Public Catalog** (under **Applications -> Settings**) is controlled per app. For apps created via MCP, `publicCatalog` defaults to `false` unless you explicitly opt in; turn the switch on when you want your live, age-rated app listed on `https://aksaspace.com/apps` and `https://aksaspace.com/apps/<id>`.
3. **Universal link & Rooms:** Share links point to `https://aksaspace.com/app/<id>` (never share `apps.aksaspace.com`). When opened from an Action or installed in a Room, your app receives `actionId` and `roomId` via `context.get`.
4. **Check In:** Calling `actions.checkIn` posts a completion check-in to the Action's Room once `action.minMinutes` have elapsed.

## Contributor flow (5 steps)

<!-- docs: tab=guides | group=Start Here | title=Contributor Flow | order=2 | pitch=Five steps from connecting your AI agent to a live app. -->

1. **Connect your AI agent:** Open the **Aksa mobile app -> Settings -> Connect Your Agent** and connect Codex, Claude, ChatGPT, Cursor, Grok Bot, or Instinct (see [AI Agents Overview](/docs/mini-apps/guides/ai-agents-overview)). Basic apps can submit right away. Sensitive scopes (`profile.*`, `location.foreground`, `health.read`, `contacts.pick`, `photos.pick`, `notifications`, `camera`) are not open yet for any developer: We are opening sensitive permissions step by step. For now apps can use check-in and calendar. Verification will matter when they open.
2. **Describe your idea (or build by hand):** Ask your connected AI agent to run the `build_mini_app` prompt and describe what you want in plain English. Your agent creates the draft, writes a custom `index.html` and `manifest.json` (up to 2 MB), and calls `upload_mini_app_bundle`. Prefer manual files? Follow [Build Your First App](/docs/mini-apps/guides/build-your-first-app).
3. **Check & iterate:** Your agent automatically runs `check_mini_app_live` to verify bundle validity, scopes, and readiness, and can load existing code anytime with `get_mini_app({ appId, includeBundle: true })`. Once live, open **Test On Device** in [Developer Studio](/developers/apps) to scan the QR code on your phone.
4. **Submit:** Confirm the agent's proposal (`submit_mini_app_for_review` asks for explicit confirmation and defaults `publicCatalog` to `false`). Upload your logo in Developer Studio (a square PNG, JPEG or WebP, at least 256×256 px) when listing. Passing checks move the version to **in review**.
5. **Review, publish & manage:** An Aksa admin approves or rejects with a note, and approved versions publish to **live**. From **Applications -> App -> Settings** in [Developer Studio](/developers/apps), you can edit listing metadata or icon without submitting new code, toggle **Show In Public Catalog**, **Withdraw From Review**, **Unpublish App**, **Publish Live**, or **Remove App**, and test live serving with **Test On Device** or MCP `check_mini_app_live`.

## Manifest

<!-- docs: tab=reference | group=Manifest And Checks | title=Manifest | order=1 | pitch=Every field of manifest.json and the rules the automatic checks enforce. -->

```json
{
  "manifestVersion": 1,
  "id": "my-app",
  "name": "My App",
  "version": "1.0.0",
  "author": "Your Name",
  "description": "At least 10 characters about what it does.",
  "category": "mind",
  "entry": "index.html",
  "icon": "icon.svg",
  "ageRating": 4,
  "url": "https://apps.aksaspace.com/app/my-app",
  "bridge": { "version": 1, "scopes": ["actions.checkin"] },
  "action": { "title": "Do my thing", "minMinutes": 5, "proof": "mini_app" },
  "data": { "network": "none" }
}
```

Field rules (checked by the automatic checks, see `checkMiniAppSubmission`):

| Field | Required | Rule |
|---|---|---|
| `manifestVersion` | Yes | The number `1`. |
| `id` | Yes | 2 to 48 lowercase letters, digits and dashes, starting with a letter or digit. It is the app's address and cannot change. |
| `name` | Yes | 1 to 30 characters. |
| `author` | Yes | 1 to 60 characters. |
| `description` | Yes | 10 to 300 characters. |
| `version` | Yes | Three numbers like `1.0.0`. Each submission needs a new version. |
| `category` | Yes | One of `faith`, `health`, `productivity`, `learning`, `mind`, `finance`, `social`, `other`. |
| `entry` | Yes | Exactly `index.html`: one file, 2 MB at most. |
| `ageRating` | To submit | A whole number from 0 to 99. A version without a rating is rejected and is never served. |
| `bridge.version` | Yes | The number `1`. |
| `bridge.scopes` | Yes | A list of known scopes, no duplicates. It may be empty. |
| `bridge.methods` | No | The methods your page calls. Each must exist, and each scoped method needs its scope in `bridge.scopes`. |
| `action.title` | If `action` is set | 1 to 60 characters. |
| `action.minMinutes` | If `action` is set | A whole number from 1 to 180. |
| `action.roomName`, `action.proof` | No | Free text, not checked. |
| `data.network` | No | `"none"`, or `{ "allow": ["https://api.example.com"] }` with `https` origins only. Each origin is reviewed. |
| `data.bundled` | No | A list of what you embed. Not checked. |
| `icon`, `url` | No | Optional metadata in `manifest.json`. Your logo is uploaded in Developer Studio (a square PNG, JPEG or WebP, at least 256×256 px; Aksa shrinks it to fit). A new app cannot be submitted without one. |

Common mistakes:

- Calling a method the manifest does not list, or listing a method whose scope you did not declare.
- Reusing a version number. A rejected version is final: fix it and submit the next number.
- Forgetting `ageRating`. It is optional in a draft and required to submit.
- Declaring a network origin with `http` or a path. Only `https://host` is accepted.

## Bridge methods

<!-- docs: tab=bridge | group=Aksa Bridge | title=Bridge Methods | order=1 | pitch=Every method your page can call, the scope it needs and who may use it. -->

Use `aksa.request({method, params})` or the helpers in `aksa-mini.js`.

| Method | Scope | Tier |
|---|---|---|
| `context.get` (`v`, `appId`, your pseudonymous `userId` once `profile.basic` is granted, `actionId`, `roomId`) | open | any |
| `storage.get` / `storage.set` (per-app, on device) | open | any |
| `share.open`, `clipboard.write`, `ui.close` | open | any |
| `actions.checkIn` | `actions.checkin` | basic, open now |
| `calendar.addEvent` | `calendar.write` | basic, open now (reserved on the phone) |
| `profile.get`, `identity.claim` | `profile.basic` | verified, **not open yet** |
| `profile.getEmail` | `profile.email` | verified (needs explicit user consent), **not open yet** |
| `location.getCurrent` | `location.foreground` | verified (reserved), **not open yet** |
| `health.read` | `health.read` | verified (reserved), **not open yet** |
| contacts, photos, camera, notifications | their scopes | verified (reserved), **not open yet** |
| `permissions.request` (ask for your declared scopes up front) | open | any |
| `report.open` (opens the host report sheet) | open | any |
| `stars.spend` (opens the host Stars confirmation sheet) | open | any |

Every method has its own page with parameters, results, errors and an example: see the Methods groups in the Bridge SDK sidebar.

How permissions work:

- The user is asked the first time you call each scope, and the answer is remembered.
- You can only call scopes you declared in the manifest. Only `actions.checkin` and `calendar.write` are open today: a manifest that declares any other scope is rejected with the code `scope_not_open`, even for a Verified developer. See the "Scopes At A Glance" table in `docs/mini-apps/pages/permissions-and-scopes.md`.
- A scope added in a new version triggers a full review.
- `stars.spend` is the Stage 4 payment hook (MiniKit / Telegram Stars model). It prompts the native Aksa wallet confirmation, transfers Stars from the user's purchase balance to the creator's balance, and writes to the immutable ledger.
- To ask up front instead of on first use: `aksa.request({ method: "permissions.request", params: { scopes: [...] } })`,
  or `AksaMini.requestPermissions(scopes)` from `aksa-mini.js`. You get one answer per scope: `granted`,
  `denied` (remembered - the user can only change it in Settings > Connected Apps), or `unavailable` (the
  phone cannot offer it, for example an iOS-restricted native scope). A host without the method answers an
  unknown-method error; `AksaMini.requestPermissions` then resolves `supported: false`, so gate features on
  the answers, not on the call succeeding. Only scopes in your manifest's `bridge.scopes` can come back granted.

When `context.get` returns an `actionId`, you are inside an Action. Do not ask the user to "link an Action". The example
runtime hides that box automatically.

## Security rules (enforced)

<!-- docs: tab=reference | group=Security And Identity | title=Security Rules | order=3 | pitch=The CSP, network and storage rules the host enforces on every app. -->

- Strict CSP: `default-src 'none'`, inline scripts allowed only by hash, no `eval`, no inline `on*=` handlers, no
  external scripts, styles or images.
- No network by default. To use it, declare each origin in `data.network.allow`. It is reviewed, and the CSP
  `connect-src` allows only those origins.
- Your app gets no Aksa cookies and has its own storage.
- No payments and no ads in v1. Payment and ad SDKs and domains are rejected by the automatic checks.

## User identity and email

<!-- docs: tab=reference | group=Security And Identity | title=User Identity And Email | order=4 | pitch=How user ids stay pseudonymous and when an email is shared with you. -->

- `context.get().userId` is a **per-app pseudonymous id**, computed as HMAC(appId + Aksa uid) with Aksa's secret. It
  is stable for your app and means nothing in any other app.
- Email is available only via `profile.getEmail`, which needs the `profile.email` scope and a **verified** developer (the scope is not open yet; opening soon):
  - The consent screen names your app. It does not name the developer yet; that is planned before the scope opens.
  - The user can revoke it at any time.
  - Every grant and revoke is logged.
  - Your dashboard shows emails only for users who have consented.
  - Revoking (Settings > Connected Apps > Remove) deletes the consent record at once; the email leaves your dashboard.

### Personal data (UU PDP, Law No. 27 of 2022)

An email, and anything your app stores about a person, is personal data under Indonesia's Personal Data Protection
law. When you receive it you are responsible for it as a data controller for your own use:

- Use it only for the purpose shown in your listing; ask for nothing you do not need.
- Keep it secure, do not sell or share it, and delete it when the user asks or revokes consent.
- Tell Aksa right away about any leak. Under UU PDP the people affected (and the authority) must be told in writing
  within 3 x 24 hours.
- Health, location and profile scopes are sensitive and are only granted to verified developers.

See [Developer Terms](/docs/mini-apps/policies/developer-terms).

## Developer Monetization & Creator Economy (Stage 4 Stars)

<!-- docs: tab=monetization | group=Stars Economy | title=Monetization And Stars | order=1 | pitch=Stars, the 21-day holding window and cashout in rupiah. -->

Aksa empowers mini-app developers and creators to monetize directly via **Aksa Stars**, benchmarked against Telegram Stars with full Bank Indonesia (PBI PJP) compliance:

1. **Separation of Balances & Consistent Usage Milestones:**
   - **Purchase Balance:** End users acquire Stars via in-app purchases (App Store / Google Play). Stars spent inside your mini-app or sent as gifts leave their purchase balance and enter your **Creator Balance**.
   - **Creator Balance:** This is the developer's redeemable earnings balance. In addition to user gifts, live mini apps used constantly in verified Actions earn **1 Star** each time a user completes at least **10 verified check-ins across 7 distinct active days**.

2. **21-Day Rolling Holding Window (Escrow):**
   - Gifted creator Stars are subject to a rolling **21-day holding period** before moving to `availableStars`.
   - This holding period protects developers and the platform against mobile app store refund and chargeback liabilities.

3. **Creator Cashout & Settlement (Bank Indonesia / BI-FAST):**
   - **Minimum Threshold:** 1,000 Stars (equivalent to Rp 10.000 gross / Rp 7.500 net at the low-cost base payout rate of Rp 10/Star).
   - **Zero Crypto:** In compliance with Indonesian payment system regulations, disbursement is settled exclusively in **Indonesian Rupiah (IDR)**.
   - **Supported Banks:** Transfer to an Indonesian bank account in your own name (BCA, Bank Mandiri, BRI or BNI) by BI-FAST, with a flat Rp 2.500 network disbursement fee. Aksa does not check the account with the bank: the Aksa team checks by hand who the account belongs to before sending.
   - Payout requests are executed atomically (`POST /api/mini-apps/stars/payout/request`) and can be made from the **Earnings** tab of the Developer Studio. The Stars leave your balance when the request is accepted. If the Aksa team cannot send the transfer, the request fails with a reason and the Stars come back. Requests are closed until Aksa switches payouts on.

4. **Immutable Double-Entry Ledger:**
   - Every transaction is recorded on the `starsLedger` with strict conservation invariants (`purchase + creator + fees = reserve`).
   - If an app store refund occurs within the holding window, an exact audit reversal entry (`reason: "reversal"`) is appended; ledger entries are never mutated.

## Developer Studio

<!-- docs: tab=guides | group=Development Guides | title=Developer Studio | order=7 | pitch=Monitor your agent-built apps, inspect analytics, test live links, and manage visibility. -->

These docs are published at **aksaspace.com/docs/mini-apps** (public, no account needed; `/developers` redirects here) and sourced from the public repository at **https://github.com/aksa-official/docs**.

Open **aksaspace.com/developers/apps** to work inside the simplified Developer Studio. It is your human **Monitor & Control Console** for apps your AI agent creates and updates, with three focused workspace tabs plus your **Account Menu** (**Developer Profile**, **Developer Docs**, and **Log Out**):

- **Home:** Welcome card, quick jump to your latest app, verification status, and instructions to connect your AI agent in **Aksa mobile app -> Settings -> Connect Your Agent**.
- **Applications:** A searchable grid of your apps (`#apps`). Opening an app (`#apps/<id>`) reveals five detail tabs:
  - **General Information:** Live metadata, canonical share link (`https://aksaspace.com/app/<id>`), and pseudonymous user ledger.
  - **Versions:** Timeline of Automatic Checks, Review, and Live status with failed-check links and reviewer notes.
  - **Analytics:** Opens, active people, new people, check-ins and check-in rate for 7, 30 or 90 days, with the change against the previous period; retention, peak hours, platform and version. Days are Indonesia time (WIB). Definitions and privacy rules: [ANALYTICS_SPEC.md](ANALYTICS_SPEC.md).
  - **Test On Device:** Scannable QR code and link to open your live app inside Aksa mobile. To inspect readiness or serving issues before or after launch, ask your agent to call MCP `check_mini_app_live({ appId })`.
  - **Settings:** Edit listing metadata and logo without resubmitting code, toggle **Show In Public Catalog** (`/apps`), **Withdraw From Review**, **Unpublish App** / **Publish Live**, or **Remove App**.
- **Earnings:** Coming Soon. Earnings and payouts are not available yet, so the tab shows a notice only. When we open earnings, it will show creator Stars, the 21-day holding period, available Stars, BI-FAST bank account settings, payout history, and **Request Payout**.

The same dashboard data comes from `GET /api/mini-apps/developer/dashboard`:

- per app: opens and check-ins per day for the last 30 days (the Analytics tab reads `GET /api/mini-apps/developer/analytics?appId=<id>&from=YYYYMMDD&to=YYYYMMDD`, aggregate counts only)
- per version: its status, the reviewer's note and the automatic check results
- users, as pseudonymous ids, with an email only for users who consented

### Verification & Publisher Tiers

Every developer starts on the **Basic** tier (supports `actions.checkin` and `calendar.write`). To unlock sensitive scopes (`profile.basic`, `profile.email`, `location.foreground`, `health.read`, `contacts.pick`, `photos.pick`, `notifications`):

1. Verify your Aksa account email.
2. Open **Account Menu -> Developer Profile** in Developer Studio (or click **Request Verification** on the Studio Home checklist), fill in your **Publisher / Developer Name** and **Support / Contact Email**, save, and accept the current Developer Terms.
3. Click **Request Verification**. Your tier badge updates to **Verification Pending** until an Aksa reviewer completes the manual identity/company check outside Aksa (no ID document files are stored on Aksa).
4. Once approved, your profile moves to **Verified Publisher**. If rejected, your Developer Profile modal displays the reviewer's note so you can update your details and click **Re-request Verification**.

> **Coming Soon:** earnings and payouts are not available yet. The Earnings tab shows a notice only, with no amounts, bank form or payout button. What follows describes how we plan for earnings to work, and that plan can change.

The **Earnings** tab will show your creator Stars, how many are still in the 21-day holding period, how many are available, your bank account, your payout history, and a **Request Payout** button. The same data comes from `GET /api/mini-apps/stars/payout/eligibility` and `GET /api/mini-apps/stars/payout/history`.

- **Bank account.** Add or change it in the tab (`PUT /api/mini-apps/stars/payout/profile`). It is checked (supported bank, 6 to 20 digits, holder name), shown masked to the last four digits, and never filled in for you. The name must match the account exactly.
- **Holding period.** A request can use only the available Stars. Stars still in the holding period cannot be requested, even through the API.
- **Status.** A request is Pending, then Processing, then Paid. A failed request shows the reason and returns the Stars.
