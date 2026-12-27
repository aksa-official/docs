---
title: Daily Check-In
tab: examples
group: Mini App Blueprints
order: 10
pitch: One-tap daily habit check-in with streak display, level progress, and persistent storage.
---

Use this blueprint when a habit only needs one honest confirmation per day, with a streak counter and level badge that survive closing the app.

## What It Proves

- **Pattern:** One-tap daily check-in with streak tracking (`storage.get` / `storage.set`)
- **Action proof:** `mini_app` (`minMinutes: 1`)
- **Scopes:** `actions.checkin`
- **Bridge methods:** `actions.checkIn`, `context.get`, `storage.get`, `storage.set`

## Manifest

```json manifest.json
{
  "manifestVersion": 1,
  "id": "blueprint-daily-checkin",
  "name": "Daily Check-In",
  "version": "1.0.0",
  "author": "Aksa Developer",
  "description": "One-tap daily habit check-in with streak tracking, level progress, and persistent storage.",
  "category": "productivity",
  "entry": "index.html",
  "ageRating": 4,
  "bridge": {
    "version": 1,
    "scopes": ["actions.checkin"],
    "methods": ["actions.checkIn", "context.get", "storage.get", "storage.set"]
  },
  "action": {
    "title": "Daily habit check-in",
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
<title>Daily Check-In</title>
<style>
  :root { color-scheme: light dark; }
  body { font-family: system-ui, sans-serif; margin: 0; padding: 20px; background: #fafaf9; color: #18181b; }
  .card { background: #fff; border: 1px solid #e4e4e7; border-radius: 18px; padding: 18px; margin: 14px 0; }
  .row { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
  .badge { display: inline-block; padding: 4px 10px; border-radius: 999px; background: #f4f4f5; font-size: 12px; font-weight: 600; }
  .big { font-size: 42px; font-weight: 800; line-height: 1.1; margin: 8px 0 4px; }
  .muted { color: #71717a; font-size: 13px; margin: 0; }
  button { width: 100%; font: inherit; font-weight: 600; padding: 14px 18px; border-radius: 999px; border: 0; background: #18181b; color: #fff; cursor: pointer; }
  button:disabled { opacity: 0.45; cursor: default; }
  #status { margin-top: 10px; font-size: 13px; color: #52525b; }
</style>
</head>
<body>
  <div class="row">
    <h1 style="margin:0;font-size:22px;">Daily Check-In</h1>
    <span class="badge" id="level">Level 1 Seed</span>
  </div>
  <div class="card">
    <p class="muted">Current streak</p>
    <div class="big"><span id="streak">0</span> days</div>
    <p class="muted" id="total">0 total check-ins</p>
  </div>
  <div class="card">
    <p class="muted" id="today-label">Ready for today</p>
    <button id="checkin-btn">Check In For Today</button>
    <p id="status"></p>
  </div>
<script>
  var KEY = "daily_checkin_v1";
  var LEVELS = [[0, "Seed"], [3, "Sprout"], [7, "Steady"], [14, "Rooted"], [30, "Grounded"]];
  var state = { streak: 0, total: 0, lastDay: "" };

  function call(method, params) {
    if (!window.aksa || typeof window.aksa.request !== "function") {
      var err = new Error("Outside Aksa host");
      err.code = "no_host";
      return Promise.reject(err);
    }
    return window.aksa.request({ method: method, params: params || {} });
  }

  function dayKey(offsetDays) {
    var d = new Date();
    d.setDate(d.getDate() + (offsetDays || 0));
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function levelFor(total) {
    var num = 1, name = LEVELS[0][1];
    for (var i = 0; i < LEVELS.length; i++) {
      if (total >= LEVELS[i][0]) { num = i + 1; name = LEVELS[i][1]; }
    }
    return "Level " + num + " " + name;
  }

  function render() {
    var doneToday = state.lastDay === dayKey(0);
    document.getElementById("streak").textContent = String(state.streak);
    document.getElementById("total").textContent = state.total + " total check-ins";
    document.getElementById("level").textContent = levelFor(state.total);
    document.getElementById("today-label").textContent = doneToday ? "Completed today" : "Ready for today";
    document.getElementById("checkin-btn").disabled = doneToday;
    document.getElementById("checkin-btn").textContent = doneToday ? "Checked In Today" : "Check In For Today";
  }

  function saveState() {
    return call("storage.set", { key: KEY, value: JSON.stringify(state) }).catch(function () {});
  }

  call("storage.get", { key: KEY }).then(function (res) {
    if (res && res.value) {
      try { state = Object.assign(state, JSON.parse(res.value)); } catch (e) {}
    }
    render();
  }).catch(function () {
    render();
  });

  document.getElementById("checkin-btn").addEventListener("click", function () {
    var today = dayKey(0);
    if (state.lastDay === today) return;
    var yesterday = dayKey(-1);
    state.streak = state.lastDay === yesterday ? state.streak + 1 : 1;
    state.total += 1;
    state.lastDay = today;
    render();
    var statusEl = document.getElementById("status");
    statusEl.textContent = "Saving...";
    saveState().then(function () {
      return call("context.get");
    }).then(function (ctx) {
      if (!ctx || !ctx.actionId) {
        statusEl.textContent = "Saved locally. Open from an Action to post proof.";
        return null;
      }
      return call("actions.checkIn", {
        actionId: ctx.actionId,
        summary: "Day " + state.streak + " streak checked in (" + state.total + " total)"
      }).then(function () {
        statusEl.textContent = "Checked in to your Action.";
      });
    }).catch(function (err) {
      if (err && err.code === 4001) statusEl.textContent = "Check-in permission denied. Enable it in Settings.";
      else if (err && err.code === 4290) statusEl.textContent = "Too many taps. Wait a moment and retry.";
      else if (err && err.code === "no_host") statusEl.textContent = "Preview mode: saved in memory only.";
      else statusEl.textContent = "Saved locally; check-in could not be sent right now.";
    });
  });
</script>
</body>
</html>
```

## Ship It

### Via AI Agent (`build_mini_app`)

Connect your agent in **Aksa app -> Settings -> Connect Your Agent** and paste:

> Use the Aksa MCP `build_mini_app` prompt to create a Mini App with this idea: "A one-tap daily habit check-in app with a consecutive streak counter, total check-in level badge, and persistent storage that checks in to the linked Action."

### Via Manual Upload

1. Create a draft app in **Developer Studio** (`/developers/apps`).
2. Save the two code blocks above as `manifest.json` and `index.html`.
3. Upload them in the app's **Versions** tab, verify automatic checks pass, and submit for review.

## Test Checklist

- First open shows `0 days`, `0 total check-ins`, and `Level 1 Seed`.
- Tapping **Check In For Today** increments streak and total, disables the button, and writes under key `daily_checkin_v1`.
- Reopening the same day keeps the button disabled and preserves the streak.
- Denying `actions.checkin` (`4001`) still keeps the local save and shows the Settings message.
- Opening outside Aksa (`no_host`) renders cleanly without throwing.

## Variations

| Variation | What to change |
|---|---|
| Morning/Evening pair | Store `morningDay` and `eveningDay` keys and check in only when both match today |
| Abstinence streak | Track `startDay` and show days clean instead of incrementing daily |
| Group challenge | Customize `action.title` and `LEVELS` labels to match your Room theme |
