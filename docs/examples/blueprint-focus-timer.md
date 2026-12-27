---
title: Focus Timer
tab: examples
group: Mini App Blueprints
order: 12
pitch: Countdown timer with minimum minutes enforcement, pause/resume, and check-in on completion.
---

Use this blueprint for timed sessions (deep work, meditation, stretching, study blocks) where the person should finish a countdown before checking in.

## What It Proves

- **Pattern:** Countdown timer with start/pause/reset and completion-gated check-in
- **Action proof:** `mini_app` (`minMinutes: 5`)
- **Scopes:** `actions.checkin`
- **Bridge methods:** `actions.checkIn`, `context.get`, `storage.get`, `storage.set`

## Manifest

```json manifest.json
{
  "manifestVersion": 1,
  "id": "blueprint-focus-timer",
  "name": "Focus Timer",
  "version": "1.0.0",
  "author": "Aksa Developer",
  "description": "Countdown focus timer with pause and resume, session count, and check-in on completion.",
  "category": "productivity",
  "entry": "index.html",
  "ageRating": 4,
  "bridge": {
    "version": 1,
    "scopes": ["actions.checkin"],
    "methods": ["actions.checkIn", "context.get", "storage.get", "storage.set"]
  },
  "action": {
    "title": "Complete a focus session",
    "minMinutes": 5,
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
<title>Focus Timer</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 0; padding: 20px; background: #fafaf9; color: #18181b; }
  .card { background: #fff; border: 1px solid #e4e4e7; border-radius: 18px; padding: 24px 18px; margin: 14px 0; text-align: center; }
  .clock { font-size: 58px; font-weight: 800; font-variant-numeric: tabular-nums; margin: 12px 0; }
  .muted { color: #71717a; font-size: 13px; margin: 0; }
  .row { display: flex; gap: 10px; margin-top: 14px; }
  button { flex: 1; font: inherit; font-weight: 600; padding: 13px; border-radius: 999px; border: 1px solid #e4e4e7; background: #fff; color: #18181b; cursor: pointer; }
  button.primary { background: #18181b; color: #fff; border-color: #18181b; }
  button:disabled { opacity: 0.45; cursor: default; }
  #status { font-size: 13px; color: #52525b; margin-top: 12px; }
</style>
</head>
<body>
  <h1 style="margin:0;font-size:22px;">Focus Timer</h1>
  <div class="card">
    <p class="muted" id="sessions">0 sessions completed</p>
    <div class="clock" id="clock">05:00</div>
    <p class="muted" id="hint">Minimum 5 minutes to unlock check-in.</p>
    <div class="row">
      <button class="primary" id="toggle-btn">Start</button>
      <button id="reset-btn">Reset</button>
    </div>
    <div class="row">
      <button class="primary" id="checkin-btn" disabled>Check In Session</button>
    </div>
    <p id="status"></p>
  </div>
<script>
  var KEY = "focus_timer_sessions_v1";
  var TOTAL_SECONDS = 5 * 60;
  var remaining = TOTAL_SECONDS;
  var timerId = null;
  var finished = false;
  var sessions = 0;

  function call(method, params) {
    if (!window.aksa || typeof window.aksa.request !== "function") {
      var err = new Error("Outside Aksa host");
      err.code = "no_host";
      return Promise.reject(err);
    }
    return window.aksa.request({ method: method, params: params || {} });
  }

  function format(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function render() {
    document.getElementById("clock").textContent = format(remaining);
    document.getElementById("sessions").textContent = sessions + " sessions completed";
    document.getElementById("toggle-btn").textContent = timerId ? "Pause" : (finished ? "Done" : "Start");
    document.getElementById("toggle-btn").disabled = finished;
    document.getElementById("checkin-btn").disabled = !finished;
  }

  function stopTick() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  call("storage.get", { key: KEY }).then(function (res) {
    sessions = Number(res && res.value) || 0;
    render();
  }).catch(function () {
    render();
  });

  document.getElementById("toggle-btn").addEventListener("click", function () {
    if (finished) return;
    if (timerId) {
      stopTick();
      render();
      return;
    }
    timerId = setInterval(function () {
      remaining -= 1;
      if (remaining <= 0) {
        remaining = 0;
        finished = true;
        stopTick();
        document.getElementById("hint").textContent = "Session complete! You can check in now.";
      }
      render();
    }, 1000);
    render();
  });

  document.getElementById("reset-btn").addEventListener("click", function () {
    stopTick();
    remaining = TOTAL_SECONDS;
    finished = false;
    document.getElementById("hint").textContent = "Minimum 5 minutes to unlock check-in.";
    document.getElementById("status").textContent = "";
    render();
  });

  document.getElementById("checkin-btn").addEventListener("click", function () {
    if (!finished) return;
    sessions += 1;
    call("storage.set", { key: KEY, value: String(sessions) }).catch(function () {});
    var statusEl = document.getElementById("status");
    statusEl.textContent = "Sending check-in...";
    call("context.get").then(function (ctx) {
      if (!ctx || !ctx.actionId) {
        statusEl.textContent = "Session saved locally. Open from an Action to check in.";
        return null;
      }
      return call("actions.checkIn", {
        actionId: ctx.actionId,
        summary: "Completed 5-minute focus session (#" + sessions + ")"
      }).then(function () {
        statusEl.textContent = "Checked in to your Action.";
      });
    }).catch(function (err) {
      if (err && err.code === 4001) statusEl.textContent = "Permission denied. Enable check-in in Settings.";
      else if (err && err.code === 4290) statusEl.textContent = "Too many requests. Wait a moment.";
      else statusEl.textContent = "Session saved locally; check-in could not be sent.";
    });
    finished = false;
    remaining = TOTAL_SECONDS;
    render();
  });
</script>
</body>
</html>
```

## Ship It

### Via AI Agent (`build_mini_app`)

> Use the Aksa MCP `build_mini_app` prompt to create a Mini App with this idea: "A 5-minute countdown focus timer with start, pause, reset, completed session count, and check-in unlocked only when the timer reaches 00:00."

### Via Manual Upload

1. Create a draft app in **Developer Studio** (`/developers/apps`).
2. Save `manifest.json` and `index.html`, upload them, and verify automatic checks pass.

## Test Checklist

- **Check In Session** stays disabled while the countdown is running or paused.
- Clicking **Pause** stops decrementing; **Start** resumes from the remaining time.
- Reaching `00:00` enables **Check In Session** and updates the hint text.
- Checking in increments `focus_timer_sessions_v1` and resets the timer cleanly.

## Variations

| Variation | What to change |
|---|---|
| Pomodoro | Alternate `25 * 60` focus and `5 * 60` break phases |
| Stopwatch | Count upward and unlock check-in once `elapsed >= minMinutes * 60` |
| Duration presets | Add buttons for 5, 15, and 25 minutes (keep `action.minMinutes` aligned) |
