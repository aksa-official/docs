---
title: Habit Tracker With Calendar
tab: examples
group: Mini App Blueprints
order: 15
pitch: Check off a habit and add a recurring reminder event to the device calendar using calendar.write.
---

Use this blueprint when a habit benefits from blocking time on the user's device calendar. It demonstrates both currently open developer scopes (`actions.checkin` and `calendar.write`).

## What It Proves

- **Pattern:** Habit check-in plus calendar reminder scheduling with graceful `4001`/`4200` handling
- **Action proof:** `mini_app` (`minMinutes: 1`)
- **Scopes:** `actions.checkin`, `calendar.write` (both open in `MINI_APP_ENABLED_SCOPES`)
- **Bridge methods:** `actions.checkIn`, `calendar.addEvent`, `context.get`, `storage.get`, `storage.set`

## Manifest

```json manifest.json
{
  "manifestVersion": 1,
  "id": "blueprint-habit-calendar",
  "name": "Habit Calendar",
  "version": "1.0.0",
  "author": "Aksa Developer",
  "description": "Track a daily habit and add a reminder block to the device calendar with one tap.",
  "category": "productivity",
  "entry": "index.html",
  "ageRating": 4,
  "bridge": {
    "version": 1,
    "scopes": ["actions.checkin", "calendar.write"],
    "methods": ["actions.checkIn", "calendar.addEvent", "context.get", "storage.get", "storage.set"]
  },
  "action": {
    "title": "Schedule and check in habit",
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
<title>Habit Calendar</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 0; padding: 20px; background: #fafaf9; color: #18181b; }
  .card { background: #fff; border: 1px solid #e4e4e7; border-radius: 18px; padding: 18px; margin: 14px 0; }
  label { display: block; font-size: 13px; color: #52525b; margin-bottom: 6px; }
  input { width: 100%; box-sizing: border-box; font: inherit; padding: 11px 12px; border-radius: 12px; border: 1px solid #d4d4d8; margin-bottom: 12px; }
  button { width: 100%; font: inherit; font-weight: 600; padding: 13px; border-radius: 999px; border: 1px solid #e4e4e7; background: #fff; color: #18181b; cursor: pointer; margin-top: 8px; }
  button.primary { background: #18181b; color: #fff; border-color: #18181b; }
  #status { font-size: 13px; color: #52525b; margin: 10px 0 0; }
</style>
</head>
<body>
  <h1 style="margin:0;font-size:22px;">Habit Calendar</h1>
  <div class="card">
    <label for="habit-title">Habit name</label>
    <input id="habit-title" type="text" value="Evening Walk" maxlength="80">
    <label for="habit-time">Reminder time tomorrow (HH:MM)</label>
    <input id="habit-time" type="time" value="07:30">
    <button id="cal-btn">Add Calendar Reminder</button>
    <button class="primary" id="checkin-btn">Check In Today</button>
    <p id="status">Ready.</p>
  </div>
<script>
  var KEY = "habit_calendar_v1";

  function call(method, params) {
    if (!window.aksa || typeof window.aksa.request !== "function") {
      var err = new Error("Outside Aksa host");
      err.code = "no_host";
      return Promise.reject(err);
    }
    return window.aksa.request({ method: method, params: params || {} });
  }

  function nextOccurrenceMs(timeStr) {
    var parts = String(timeStr || "07:30").split(":");
    var h = Number(parts[0]) || 7;
    var m = Number(parts[1]) || 30;
    var d = new Date();
    d.setDate(d.getDate() + 1);
    d.setHours(h, m, 0, 0);
    return d.getTime();
  }

  function setStatus(msg) {
    document.getElementById("status").textContent = msg;
  }

  call("storage.get", { key: KEY }).then(function (res) {
    if (res && res.value) {
      var saved = JSON.parse(res.value);
      if (saved.title) document.getElementById("habit-title").value = saved.title;
      if (saved.time) document.getElementById("habit-time").value = saved.time;
    }
  }).catch(function () {});

  function saveInputs() {
    var title = document.getElementById("habit-title").value.trim() || "Daily Habit";
    var time = document.getElementById("habit-time").value || "07:30";
    call("storage.set", { key: KEY, value: JSON.stringify({ title: title, time: time }) }).catch(function () {});
    return { title: title, time: time };
  }

  document.getElementById("cal-btn").addEventListener("click", function () {
    var data = saveInputs();
    var startMs = nextOccurrenceMs(data.time);
    setStatus("Opening calendar...");
    call("calendar.addEvent", {
      title: data.title + " (Aksa)",
      startMs: startMs,
      endMs: startMs + 30 * 60 * 1000,
      notes: "Scheduled from Habit Calendar mini app."
    }).then(function (res) {
      if (res && res.ok === false) setStatus("Calendar event was not added.");
      else setStatus("Reminder added for tomorrow at " + data.time + ".");
    }).catch(function (err) {
      if (err && err.code === 4001) setStatus("Calendar permission denied. You can enable it in Settings.");
      else if (err && err.code === 4200) setStatus("Calendar is not available on this device.");
      else if (err && err.code === "no_host") setStatus("Preview mode: calendar requires the Aksa app.");
      else setStatus("Could not add calendar reminder.");
    });
  });

  document.getElementById("checkin-btn").addEventListener("click", function () {
    var data = saveInputs();
    setStatus("Checking in...");
    call("context.get").then(function (ctx) {
      if (!ctx || !ctx.actionId) {
        setStatus("Saved locally. Open from an Action to check in.");
        return null;
      }
      return call("actions.checkIn", {
        actionId: ctx.actionId,
        summary: "Completed " + data.title
      }).then(function () {
        setStatus("Checked in: " + data.title);
      });
    }).catch(function (err) {
      if (err && err.code === 4001) setStatus("Check-in permission denied. Enable it in Settings.");
      else setStatus("Saved locally; check-in could not be sent.");
    });
  });
</script>
</body>
</html>
```

## Ship It

### Via AI Agent (`build_mini_app`)

> Use the Aksa MCP `build_mini_app` prompt to create a Mini App with this idea: "A habit tracker that saves a habit name and reminder time, adds a 30-minute reminder event to the device calendar using calendar.write, and checks in to the linked Action."

### Via Manual Upload

1. Create a draft app in **Developer Studio** (`/developers/apps`).
2. Save `manifest.json` and `index.html`, upload them, and verify both `actions.checkin` and `calendar.write` pass scope checks.

## Test Checklist

- **Add Calendar Reminder** triggers the host consent sheet for `calendar.write` on first tap.
- Denying consent (`4001`) shows a calm inline message and never re-prompts in a loop.
- On devices without calendar support (`4200`), the habit check-in button still works.
- Input title and time persist via `storage.set`.

## Variations

| Variation | What to change |
|---|---|
| Weekly review block | Shift `startMs` to next Sunday at `19:00` for 45 minutes |
| Multi-habit list | Render 3 saved habits, each with its own **Schedule** and **Done** button |
| Custom duration | Add a 15 / 30 / 60 minute selector mapped to `endMs` |
