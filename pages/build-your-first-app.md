---
title: Build Your First App
tab: guides
group: Start Here
order: 3
pitch: Build, check and submit a one-file mini app that counts glasses of water and checks in to an Action.
---

A mini app is one `index.html` and one `manifest.json`. This guide builds a small counter, runs the same automatic checks Aksa runs on submit, and ends with the app in review.

## Step 0: Get Ready

You need an Aksa account. Reading these docs needs nothing, but submitting does.

1. Open [Developer Studio](/developers/apps) and click **Continue with Google** on the welcome card.
2. Open **Account Menu -> Developer Profile** (top right) or **Open Profile** on Home to set a publisher name and contact email, then accept the Developer Terms.
3. Sensitive scopes (`profile.*`, `location.foreground`, `health.read`, `contacts.pick`, `photos.pick`, `notifications`, `camera`) are not open yet, for any developer. We are opening sensitive permissions step by step. For now apps can use check-in and calendar. Verification will matter when they open.

> [!CHECKPOINT] Step 0 Checkpoint
> - Your email is verified.
> - Your profile has a name and a contact email.
> - You accepted the current Developer Terms.

## Step 1: Write The Manifest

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

## Step 2: Write The Page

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

> [!CHECKPOINT] Step 2 Checkpoint
> - The page is one file under 2 MB.
> - It has no `fetch`, no external `src` or `href`, and no `eval`.
> - It calls only methods you declared.

## Step 3: Run App Checker

Open [Developer Studio](/developers/apps), switch to the **App Checker** tab (`#checker`), and paste or upload `manifest.json` and `index.html`. App Checker runs the exact same automatic checks the server runs on submit, links any issue to its rule, and gives you one-click buttons to send your draft straight into **Simulator** or **Submit App**. See [Automatic Checks](/docs/mini-apps/reference/automatic-checks).

## Step 4: Try It In The Simulator

Click **Open in Simulator** (or open the **Simulator** tab) to run your page inside an iPhone 15 or Pro Max frame with Host CSP, a Light/Dark toggle, per-scope permission toggles, and a live Bridge Inspector showing every `window.aksa.request` call.

## Step 5: Submit And Track

Click **Submit App** (or **+ Create** in the top bar), upload your logo (a square PNG, JPEG or WebP, at least 256×256 px), and submit. Passing checks move your version to **in review**. Open **Applications** to follow the version timeline (`Automatic Checks -> Review -> Live`), or configure **Settings** (including **Show In Public Catalog**, on by default for new apps). Once it is live, **Test On Device** shows a QR code to open it on your phone. See [Review And Publishing](/docs/mini-apps/guides/review-and-publishing).

> [!CHECKPOINT] Step 5 Checkpoint
> - Your version shows as **In Review** in **Applications**.
> - You can pull an in-review submission back to draft via **Settings -> Withdraw From Review**.
> - Once rejected, a version is final: fix it and submit a new version number.

## Next Steps

Read [Production Readiness](/docs/mini-apps/guides/production-readiness) before you submit a real app, and the [Bridge Methods](/docs/mini-apps/bridge/bridge-methods) reference for everything else the bridge can do.
