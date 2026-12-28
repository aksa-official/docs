---
title: Build Your First App
tab: guides
group: Start Here
order: 3
pitch: Build a Mini App just by chatting with your AI agent — or write manifest.json and index.html by hand.
---

## Build With Your AI Agent (No Coding Needed)

You do **not** need to know how to code to build an Aksa Mini App. Chat with your AI agent and it handles every technical step for you:

1. Open the **Aksa mobile app -> Settings -> Connect Your Agent** and connect Codex, Claude, ChatGPT, Cursor, Grok Bot, or Instinct. See [AI Agents Overview](/docs/mini-apps/guides/ai-agents-overview).
2. Send a message like: *"Build me an Aksa Mini App called Glass Counter that tracks how many glasses of water I drink today and lets me check in to my daily Action."*
3. Your agent runs the `build_mini_app` workflow: it reads `aksa://docs/mini-apps/starter-template` and `aksa://docs/mini-apps/bridge-scopes`, creates your draft (`create_mini_app`), uploads a custom single-file app (`upload_mini_app_bundle`), checks readiness (`check_mini_app_live`), and asks your permission before submitting (`submit_mini_app_for_review`).
4. Click the `studioUrl` your agent returns to monitor status in [Developer Studio](/developers/apps), and once live, tap **Test On Device** to scan the QR code and open it on your phone.

Continue below only if you want to write `manifest.json` and `index.html` manually.

---

## Manual Walkthrough: Write Your Files By Hand

A mini app is just two files: `manifest.json` (the app's ID card: name, age rating, and permissions) and `index.html` (the screen people see and interact with). This walkthrough builds a small counter using the exact format Aksa validates on upload and submit.

### Step 0: Get Ready

You need an Aksa account. Reading these docs needs nothing, but creating and submitting apps does.

1. Open [Developer Studio](/developers/apps) and click **Continue with Google** on the welcome card.
2. Open **Account Menu -> Developer Profile** (top right) to set a publisher name and contact email, then accept the Developer Terms.
3. Sensitive scopes (`profile.*`, `location.foreground`, `health.read`, `contacts.pick`, `photos.pick`, `notifications`, `camera`) are not open yet, for any developer. We are opening sensitive permissions step by step. For now apps can use check-in and calendar. Verification will matter when they open.

> [!CHECKPOINT] Step 0 Checkpoint
> - Your email is verified.
> - Your profile has a name and a contact email.
> - You accepted the current Developer Terms.

### Step 1: Write The Manifest

The manifest describes your app. Save it as `manifest.json`.

```json manifest.json
{
  "manifestVersion": 1,
  "id": "glass-counter",
  "name": "Glass Counter",
  "version": "1.0.0",
  "author": "Your Name",
  "description": "Count the glasses of water you drink today.",
  "category": "health",
  "entry": "index.html",
  "icon": "icon.svg",
  "ageRating": 4,
  "url": "https://apps.aksaspace.com/app/glass-counter",
  "bridge": {
    "version": 1,
    "scopes": ["actions.checkin"],
    "methods": ["actions.checkIn", "context.get", "storage.get", "storage.set"]
  },
  "action": { "title": "Drink 8 glasses of water", "minMinutes": 1, "proof": "mini_app" },
  "data": { "network": "none" }
}
```

> [!NOTE] Why These Fields
> `ageRating` is required: an app without a rating is rejected. `data.network` is `"none"` because this app never calls the network. `actions.checkin` is the scope that lets the app check in to an Action.

> [!CHECKPOINT] Step 1 Checkpoint
> - `id` uses lowercase letters, digits and dashes.
> - Every method you will call is listed under `bridge.methods`, and its scope is declared.

### Step 2: Write The Page

Save this as `index.html`. It talks to Aksa only through the bridge, `window.aksa.request`.

```html index.html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Glass Counter</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 0; padding: 24px; background: #fefefe; color: #111; }
  button { font: inherit; padding: 12px 20px; border-radius: 999px; border: 1px solid #ddd; background: #111; color: #fff; }
</style>
</head>
<body>
<h1>Glass Counter</h1>
<p id="count">0 glasses today</p>
<button id="add">Add A Glass</button>
<button id="done">Check In</button>
<script>
  var KEY = "glasses";
  var count = 0;
  function call(method, params) {
    return window.aksa.request({ method: method, params: params || {} });
  }
  function show(n) {
    document.getElementById("count").textContent = n + " glasses today";
  }
  call("storage.get", { key: KEY }).then(function (v) {
    count = Number(v.value) || 0;
    show(count);
  });
  document.getElementById("add").addEventListener("click", function () {
    count += 1;
    show(count);
    call("storage.set", { key: KEY, value: String(count) });
  });
  document.getElementById("done").addEventListener("click", function () {
    call("context.get").then(function (ctx) {
      return call("actions.checkIn", { summary: count + " glasses", actionId: ctx.actionId });
    });
  });
</script>
</body>
</html>
```

> [!WARNING] No Inline Handlers
> Use `addEventListener`. Attributes such as `onclick=` are blocked by the host CSP, and the automatic checks reject them. External scripts, styles and images are blocked too, so keep everything in this one file.

### What The Bridge Sends And Receives

When the user taps **Check In**, `window.aksa.request` sends a JSON-RPC 2.0 request to the Aksa host and resolves with the check-in result:

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "actions.checkIn",
  "params": {
    "actionId": "act_water_daily",
    "summary": "4 glasses"
  }
}
```

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "result": {
    "ok": true,
    "checkInId": "chk_9f3a2c"
  }
}
```

> [!CHECKPOINT] Step 2 Checkpoint
> - The page is one file under 2 MB.
> - It has no `fetch`, no external `src` or `href`, and no `eval`.
> - It calls only methods you declared.

### Step 3: Upload, Validate & Check Readiness

Have your connected AI agent upload your files with `upload_mini_app_bundle`, which runs the exact same automatic checks Aksa runs on submit and returns actionable errors if anything needs fixing. Then run `check_mini_app_live({ appId })` to inspect readiness and metadata. See [Automatic Checks](/docs/mini-apps/reference/automatic-checks).

Example `check_mini_app_live` response before submitting:

```json
{
  "appId": "glass-counter",
  "live": false,
  "status": "draft",
  "publicCatalog": false,
  "ageRating": 4,
  "checks": { "ok": true, "errors": [], "warnings": [] }
}
```

> [!CHECKPOINT] Step 3 Checkpoint
> - `checks.errors` is empty.
> - `ageRating` is set and matches your app's content.

### Step 4: Submit And Track

Submit with `submit_mini_app_for_review` (your agent asks for explicit confirmation first; `publicCatalog` defaults to `false`). Passing checks move your version to **in review**. Open **Applications** in [Developer Studio](/developers/apps) to follow the version timeline (`Automatic Checks -> Review -> Live`), upload your logo, or adjust **Settings**. Once it is live, **Test On Device** shows a QR code to open it on your phone. See [Review And Publishing](/docs/mini-apps/guides/review-and-publishing).

> [!CHECKPOINT] Step 4 Checkpoint
> - Your version shows as **In Review** in **Applications**.
> - You can pull an in-review submission back to draft via **Settings -> Withdraw From Review**.
> - Once rejected, a version is final: fix it and submit a new version number.

## Next Steps

Read [Production Readiness](/docs/mini-apps/guides/production-readiness) before you submit a real app, and the [Bridge Methods](/docs/mini-apps/bridge/bridge-methods) reference for everything else the bridge can do.
