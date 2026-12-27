---
title: Timed Reader
tab: examples
group: Mini App Blueprints
order: 14
pitch: Shows one reading unit at a time, requires staying on the page for N minutes, then unlocks check-in.
---

Use this blueprint for daily reading habits (articles, essays, scripture passages, book chapters, flashcards) where a person should spend real reading time before marking the unit done.

## What It Proves

- **Pattern:** Sequential unit reader with minimum reading timer before unlocking check-in
- **Action proof:** `mini_app` (`minMinutes: 2`)
- **Scopes:** `actions.checkin`
- **Bridge methods:** `actions.checkIn`, `context.get`, `storage.get`, `storage.set`

## Manifest

```json manifest.json
{
  "manifestVersion": 1,
  "id": "blueprint-timed-reader",
  "name": "Timed Reader",
  "version": "1.0.0",
  "author": "Aksa Developer",
  "description": "Reads one short unit at a time and requires staying on the page before unlocking check-in.",
  "category": "mind",
  "entry": "index.html",
  "ageRating": 4,
  "bridge": {
    "version": 1,
    "scopes": ["actions.checkin"],
    "methods": ["actions.checkIn", "context.get", "storage.get", "storage.set"]
  },
  "action": {
    "title": "Read today's unit",
    "minMinutes": 2,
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
<title>Timed Reader</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 0; padding: 20px; background: #fafaf9; color: #18181b; }
  .card { background: #fff; border: 1px solid #e4e4e7; border-radius: 18px; padding: 20px; margin: 14px 0; }
  .badge { display: inline-block; padding: 4px 10px; border-radius: 999px; background: #f4f4f5; font-size: 12px; font-weight: 600; }
  .body { font-size: 17px; line-height: 1.65; margin: 14px 0 0; }
  .bar { height: 6px; border-radius: 999px; background: #f4f4f5; overflow: hidden; margin: 16px 0 8px; }
  .fill { height: 100%; background: #18181b; width: 0%; transition: width 400ms linear; }
  .muted { color: #71717a; font-size: 13px; margin: 0; }
  button { width: 100%; font: inherit; font-weight: 600; padding: 13px; margin-top: 12px; border-radius: 999px; border: 0; background: #18181b; color: #fff; cursor: pointer; }
  button:disabled { opacity: 0.45; cursor: default; }
  #status { font-size: 13px; color: #52525b; margin: 10px 0 0; }
</style>
</head>
<body>
  <h1 style="margin:0;font-size:22px;">Timed Reader</h1>
  <div class="card">
    <span class="badge" id="unit-badge">Unit 1 of 3</span>
    <h2 id="unit-title" style="margin:12px 0 6px;font-size:19px;"></h2>
    <p class="body" id="unit-body"></p>
    <div class="bar"><div class="fill" id="fill"></div></div>
    <p class="muted" id="timer-label">Keep reading to unlock check-in...</p>
    <button id="finish-btn" disabled>Finish & Check In</button>
    <p id="status"></p>
  </div>
<script>
  var KEY = "timed_reader_index_v1";
  var REQUIRED_SECONDS = 120;
  var UNITS = [
    { title: "Start Small", body: "Consistency beats intensity. A two-minute daily habit builds stronger momentum than an occasional marathon session." },
    { title: "Reduce Friction", body: "Make the next good action effortless to begin. Prepare your space the night before so starting takes seconds." },
    { title: "Track Honestly", body: "Check in only when you finish the real unit. Honest logs show which routines truly stick over weeks." }
  ];
  var index = 0;
  var elapsed = 0;
  var unlocked = false;
  var tickId = null;

  function call(method, params) {
    if (!window.aksa || typeof window.aksa.request !== "function") {
      var err = new Error("Outside Aksa host");
      err.code = "no_host";
      return Promise.reject(err);
    }
    return window.aksa.request({ method: method, params: params || {} });
  }

  function renderUnit() {
    var pos = index % UNITS.length;
    var unit = UNITS[pos];
    document.getElementById("unit-badge").textContent = "Unit " + (pos + 1) + " of " + UNITS.length + " (Done: " + index + ")";
    document.getElementById("unit-title").textContent = unit.title;
    document.getElementById("unit-body").textContent = unit.body;
    elapsed = 0;
    unlocked = false;
    document.getElementById("finish-btn").disabled = true;
    updateTimer();
    if (tickId) clearInterval(tickId);
    tickId = setInterval(function () {
      elapsed += 1;
      if (elapsed >= REQUIRED_SECONDS) {
        elapsed = REQUIRED_SECONDS;
        unlocked = true;
        clearInterval(tickId);
        tickId = null;
        document.getElementById("finish-btn").disabled = false;
      }
      updateTimer();
    }, 1000);
  }

  function updateTimer() {
    var pct = Math.min(100, Math.round((elapsed / REQUIRED_SECONDS) * 100));
    var left = Math.max(0, REQUIRED_SECONDS - elapsed);
    document.getElementById("fill").style.width = pct + "%";
    document.getElementById("timer-label").textContent = unlocked
      ? "Reading time complete. You can check in now."
      : "Unlocking in " + Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
  }

  call("storage.get", { key: KEY }).then(function (res) {
    index = Number(res && res.value) || 0;
    renderUnit();
  }).catch(function () {
    renderUnit();
  });

  document.getElementById("finish-btn").addEventListener("click", function () {
    if (!unlocked) return;
    var doneTitle = UNITS[index % UNITS.length].title;
    index += 1;
    call("storage.set", { key: KEY, value: String(index) }).catch(function () {});
    var statusEl = document.getElementById("status");
    statusEl.textContent = "Checking in...";
    call("context.get").then(function (ctx) {
      if (!ctx || !ctx.actionId) {
        statusEl.textContent = "Finished! Open from an Action to post proof.";
        return null;
      }
      return call("actions.checkIn", {
        actionId: ctx.actionId,
        summary: "Read unit: " + doneTitle
      }).then(function () {
        statusEl.textContent = "Checked in to your Action.";
      });
    }).catch(function (err) {
      if (err && err.code === 4001) statusEl.textContent = "Permission denied. Enable check-in in Settings.";
      else statusEl.textContent = "Progress saved locally; check-in could not be sent.";
    });
    renderUnit();
  });
</script>
</body>
</html>
```

## Ship It

### Via AI Agent (`build_mini_app`)

> Use the Aksa MCP `build_mini_app` prompt to create a Mini App with this idea: "A timed reader that displays one embedded reading unit at a time, waits 2 minutes with a progress bar before unlocking check-in, and advances only after the user checks in."

### Via Manual Upload

1. Create a draft app in **Developer Studio** (`/developers/apps`).
2. Save `manifest.json` and `index.html`, upload them, and verify automatic checks pass.

## Test Checklist

- Opening the app twice never advances `timed_reader_index_v1`.
- **Finish & Check In** stays disabled until 2 minutes (`REQUIRED_SECONDS`) elapse.
- After check-in, the next unit renders and the timer resets cleanly.
- Sources for quoted or sacred texts must be embedded at build time and cited on the page.

## Variations

| Variation | What to change |
|---|---|
| Chapter selector | Add a non-advancing "Preview" list while keeping `index` locked to completion |
| Translation toggle | Add a button that switches between original and translated fields on each unit |
| Audio transcript | Pair embedded text with reading milestones (`minMinutes: 5`) |
