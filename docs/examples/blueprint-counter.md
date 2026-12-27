---
title: Counter
tab: examples
group: Mini App Blueprints
order: 11
pitch: Tap counter with a daily target, persistent progress, and automatic check-in when the target is reached.
---

Use this blueprint for habits measured by a repeating count (glasses of water, dhikr beads, push-up reps, pages read) that should unlock check-in once a target is hit.

## What It Proves

- **Pattern:** Target counter with increment/reset controls and daily persistence
- **Action proof:** `mini_app` (`minMinutes: 1`)
- **Scopes:** `actions.checkin`
- **Bridge methods:** `actions.checkIn`, `context.get`, `storage.get`, `storage.set`

## Manifest

```json manifest.json
{
  "manifestVersion": 1,
  "id": "blueprint-counter",
  "name": "Target Counter",
  "version": "1.0.0",
  "author": "Aksa Developer",
  "description": "Tap counter with a daily target, persistent progress bar, and check-in when the target is reached.",
  "category": "health",
  "entry": "index.html",
  "ageRating": 4,
  "bridge": {
    "version": 1,
    "scopes": ["actions.checkin"],
    "methods": ["actions.checkIn", "context.get", "storage.get", "storage.set"]
  },
  "action": {
    "title": "Hit daily counter target",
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
<title>Target Counter</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 0; padding: 20px; background: #fafaf9; color: #18181b; }
  .card { background: #fff; border: 1px solid #e4e4e7; border-radius: 18px; padding: 20px; margin: 14px 0; text-align: center; }
  .count { font-size: 56px; font-weight: 800; line-height: 1; margin: 8px 0; }
  .bar { height: 10px; border-radius: 999px; background: #f4f4f5; overflow: hidden; margin: 14px 0 8px; }
  .fill { height: 100%; background: #18181b; width: 0%; transition: width 160ms ease; }
  .muted { color: #71717a; font-size: 13px; margin: 0; }
  .row { display: flex; gap: 10px; margin-top: 14px; }
  button { flex: 1; font: inherit; font-weight: 600; padding: 14px; border-radius: 999px; border: 1px solid #e4e4e7; background: #fff; color: #18181b; cursor: pointer; }
  button.primary { background: #18181b; color: #fff; border-color: #18181b; }
  button:disabled { opacity: 0.45; cursor: default; }
  #status { font-size: 13px; color: #52525b; margin-top: 12px; }
</style>
</head>
<body>
  <h1 style="margin:0;font-size:22px;">Target Counter</h1>
  <div class="card">
    <p class="muted">Daily goal: <span id="target-label">8</span></p>
    <div class="count" id="count">0</div>
    <div class="bar"><div class="fill" id="fill"></div></div>
    <p class="muted" id="progress-label">0% complete</p>
    <div class="row">
      <button id="minus-btn">-1</button>
      <button class="primary" id="plus-btn">+1</button>
    </div>
    <div class="row">
      <button id="reset-btn">Reset</button>
      <button class="primary" id="checkin-btn" disabled>Check In</button>
    </div>
    <p id="status"></p>
  </div>
<script>
  var KEY = "counter_state_v1";
  var TARGET = 8;
  var state = { day: "", count: 0, checkedIn: false };

  function call(method, params) {
    if (!window.aksa || typeof window.aksa.request !== "function") {
      var err = new Error("Outside Aksa host");
      err.code = "no_host";
      return Promise.reject(err);
    }
    return window.aksa.request({ method: method, params: params || {} });
  }

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function render() {
    var pct = Math.min(100, Math.round((state.count / TARGET) * 100));
    document.getElementById("target-label").textContent = String(TARGET);
    document.getElementById("count").textContent = String(state.count);
    document.getElementById("fill").style.width = pct + "%";
    document.getElementById("progress-label").textContent = pct + "% complete";
    document.getElementById("minus-btn").disabled = state.count <= 0;
    var btn = document.getElementById("checkin-btn");
    btn.disabled = state.count < TARGET || state.checkedIn;
    btn.textContent = state.checkedIn ? "Checked In" : "Check In";
  }

  function save() {
    return call("storage.set", { key: KEY, value: JSON.stringify(state) }).catch(function () {});
  }

  call("storage.get", { key: KEY }).then(function (res) {
    var today = todayKey();
    if (res && res.value) {
      try { state = Object.assign(state, JSON.parse(res.value)); } catch (e) {}
    }
    if (state.day !== today) {
      state = { day: today, count: 0, checkedIn: false };
    }
    render();
  }).catch(function () {
    state.day = todayKey();
    render();
  });

  document.getElementById("plus-btn").addEventListener("click", function () {
    state.count += 1;
    render();
    save();
  });

  document.getElementById("minus-btn").addEventListener("click", function () {
    if (state.count <= 0) return;
    state.count -= 1;
    render();
    save();
  });

  document.getElementById("reset-btn").addEventListener("click", function () {
    state.count = 0;
    state.checkedIn = false;
    render();
    save();
    document.getElementById("status").textContent = "Counter reset.";
  });

  document.getElementById("checkin-btn").addEventListener("click", function () {
    if (state.count < TARGET || state.checkedIn) return;
    var statusEl = document.getElementById("status");
    statusEl.textContent = "Checking in...";
    call("context.get").then(function (ctx) {
      if (!ctx || !ctx.actionId) {
        state.checkedIn = true;
        render();
        return save().then(function () {
          statusEl.textContent = "Target reached! Open from an Action to post proof.";
        });
      }
      return call("actions.checkIn", {
        actionId: ctx.actionId,
        summary: "Reached " + state.count + "/" + TARGET + " today"
      }).then(function () {
        state.checkedIn = true;
        render();
        save();
        statusEl.textContent = "Checked in to your Action.";
      });
    }).catch(function (err) {
      if (err && err.code === 4001) statusEl.textContent = "Permission denied. Enable check-in in Settings.";
      else if (err && err.code === 4290) statusEl.textContent = "Too many requests. Wait a moment.";
      else statusEl.textContent = "Could not check in right now. Progress is saved.";
    });
  });
</script>
</body>
</html>
```

## Ship It

### Via AI Agent (`build_mini_app`)

> Use the Aksa MCP `build_mini_app` prompt to create a Mini App with this idea: "A tap counter with a daily target of 8, a progress bar, automatic daily reset, and one-tap check-in that unlocks once the target is reached."

### Via Manual Upload

1. Create a draft app in **Developer Studio** (`/developers/apps`).
2. Save `manifest.json` and `index.html`, upload them, and verify automatic checks pass.

## Test Checklist

- `+1` increments the counter, fills the progress bar, and persists across reopens on the same day.
- **Check In** stays disabled until `count >= 8`.
- **Reset** returns the count to `0` and re-locks check-in.
- Next calendar day automatically resets `count` to `0` while keeping the app clean.

## Variations

| Variation | What to change |
|---|---|
| Custom target | Set `TARGET` to `33`, `108`, or let the user pick via a `<select>` |
| Cycle rounds | Increment a `rounds` counter every time `TARGET` is reached |
| Step size | Add `+5` or `+10` quick buttons for volume habits |
