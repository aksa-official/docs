---
title: Share Card & Weekly Review
tab: examples
group: Mini App Blueprints
order: 16
pitch: Summarize weekly progress and share via share.open with an automatic clipboard.write fallback.
---

Use this blueprint to build a shareable weekly summary card without requesting any sensitive permission. Both `share.open` and `clipboard.write` are open (grant-free) Bridge methods.

## What It Proves

- **Pattern:** Weekly summary card with `share.open` -> `clipboard.write` fallback chain
- **Action proof:** `mini_app` (`minMinutes: 1`)
- **Scopes:** `actions.checkin` (`share.open` and `clipboard.write` require no scope)
- **Bridge methods:** `actions.checkIn`, `clipboard.write`, `context.get`, `share.open`, `storage.get`

## Manifest

```json manifest.json
{
  "manifestVersion": 1,
  "id": "blueprint-share-review",
  "name": "Weekly Review",
  "version": "1.0.0",
  "author": "Aksa Developer",
  "description": "Display a weekly habit summary card and share it with share.open or copy fallback.",
  "category": "social",
  "entry": "index.html",
  "ageRating": 4,
  "bridge": {
    "version": 1,
    "scopes": ["actions.checkin"],
    "methods": ["actions.checkIn", "clipboard.write", "context.get", "share.open", "storage.get"]
  },
  "action": {
    "title": "Post weekly review",
    "minMinutes": 1,
    "proof": "mini_app"
  },
  "data": { "network": "none" }
}
```

## Full App (`index.html`)

```html index.html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Weekly Review</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 0; padding: 20px; background: #fafaf9; color: #18181b; }
  .card { background: #18181b; color: #fff; border-radius: 20px; padding: 22px; margin: 14px 0; }
  .muted { color: #a1a1aa; font-size: 13px; margin: 0; }
  .metric { font-size: 40px; font-weight: 800; margin: 6px 0 10px; }
  .panel { background: #fff; border: 1px solid #e4e4e7; border-radius: 18px; padding: 16px; margin: 14px 0; }
  textarea { width: 100%; box-sizing: border-box; font: inherit; min-height: 76px; padding: 10px; border-radius: 12px; border: 1px solid #d4d4d8; }
  button { width: 100%; font: inherit; font-weight: 600; padding: 13px; border-radius: 999px; border: 1px solid #e4e4e7; background: #fff; color: #18181b; cursor: pointer; margin-top: 8px; }
  button.primary { background: #18181b; color: #fff; border-color: #18181b; }
  #status { font-size: 13px; color: #52525b; margin: 10px 0 0; }
</style>
</head>
<body>
  <h1 style="margin:0;font-size:22px;">Weekly Review</h1>
  <div class="card">
    <p class="muted">Weekly Reflection</p>
    <div class="metric" id="days-count">5 / 7 days</div>
    <p class="muted" id="card-preview">Consistent progress this week. Small steps every day.</p>
  </div>
  <div class="panel">
    <label for="reflection" style="display:block;font-size:13px;color:#52525b;margin-bottom:6px;">One win from this week</label>
    <textarea id="reflection" maxlength="240" placeholder="Finished my morning sessions on time..."></textarea>
    <button id="share-btn">Share Summary Card</button>
    <button class="primary" id="checkin-btn">Check In Review</button>
    <p id="status"></p>
  </div>
<script>
  function call(method, params) {
    if (!window.aksa || typeof window.aksa.request !== "function") {
      var err = new Error("Outside Aksa host");
      err.code = "no_host";
      return Promise.reject(err);
    }
    return window.aksa.request({ method: method, params: params || {} });
  }

  function summaryText() {
    var win = document.getElementById("reflection").value.trim();
    var base = document.getElementById("days-count").textContent + " completed this week.";
    return win ? base + " Biggest win: " + win : base;
  }

  function setStatus(msg) {
    document.getElementById("status").textContent = msg;
  }

  document.getElementById("reflection").addEventListener("input", function () {
    document.getElementById("card-preview").textContent = summaryText();
  });

  call("storage.get", { key: "weekly_days_v1" }).then(function (res) {
    if (res && res.value) {
      document.getElementById("days-count").textContent = res.value + " / 7 days";
      document.getElementById("card-preview").textContent = summaryText();
    }
  }).catch(function () {});

  document.getElementById("share-btn").addEventListener("click", function () {
    var text = summaryText();
    call("share.open", { title: "My Weekly Review", text: text }).then(function () {
      setStatus("Opened share sheet.");
    }).catch(function () {
      return call("clipboard.write", { text: text }).then(function () {
        setStatus("Share sheet unavailable. Copied summary to clipboard.");
      });
    }).catch(function () {
      setStatus("Select and copy your summary above.");
    });
  });

  document.getElementById("checkin-btn").addEventListener("click", function () {
    var text = summaryText();
    setStatus("Checking in...");
    call("context.get").then(function (ctx) {
      if (!ctx || !ctx.actionId) {
        setStatus("Open from an Action to post your weekly review.");
        return null;
      }
      return call("actions.checkIn", {
        actionId: ctx.actionId,
        summary: text
      }).then(function () {
        setStatus("Weekly review checked in.");
      });
    }).catch(function (err) {
      if (err && err.code === 4001) setStatus("Check-in permission denied. Enable it in Settings.");
      else setStatus("Could not check in right now.");
    });
  });
</script>
</body>
</html>
```

## Ship It

### Via AI Agent (`build_mini_app`)

> Use the Aksa MCP `build_mini_app` prompt to create a Mini App with this idea: "A weekly review card showing completed days and a short reflection note, sharing via share.open with an automatic clipboard.write fallback, and checking in to the linked Action."

### Via Manual Upload

1. Create a draft app in **Developer Studio** (`/developers/apps`).
2. Save `manifest.json` and `index.html`, upload them, and verify automatic checks pass.

## Test Checklist

- Typing a reflection updates the dark summary card preview live.
- When `share.open` fails (`-32601` or `4200`), the app falls back to `clipboard.write`.
- When both fail (outside Aksa), it shows the manual copy instruction instead of throwing.
- No sensitive scopes are declared.

## Variations

| Variation | What to change |
|---|---|
| Milestone badge | Show different card subtitles at 7, 30, and 100 days |
| Gratitude snapshot | Collect 3 bullet lines and join them into `summaryText()` |
| Team standup | Swap labels for "Shipped", "Next", and "Blocked" |
