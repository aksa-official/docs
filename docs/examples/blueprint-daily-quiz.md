---
title: Daily Quiz
tab: examples
group: Mini App Blueprints
order: 13
pitch: Question bank that validates the answer, advances only on a pass, and checks in when completed.
---

Use this blueprint for daily learning apps (vocabulary, trivia, scripture review, certification prep) where proving the habit means answering a prompt correctly.

## What It Proves

- **Pattern:** Built-in question bank with answer validation and loop progression
- **Action proof:** `mini_app` (`minMinutes: 1`)
- **Scopes:** `actions.checkin`
- **Bridge methods:** `actions.checkIn`, `context.get`, `storage.get`, `storage.set`

## Manifest

```json manifest.json
{
  "manifestVersion": 1,
  "id": "blueprint-daily-quiz",
  "name": "Daily Quiz",
  "version": "1.0.0",
  "author": "Aksa Developer",
  "description": "One daily question from a built-in bank. Validates the answer before advancing and checking in.",
  "category": "learning",
  "entry": "index.html",
  "ageRating": 4,
  "bridge": {
    "version": 1,
    "scopes": ["actions.checkin"],
    "methods": ["actions.checkIn", "context.get", "storage.get", "storage.set"]
  },
  "action": {
    "title": "Pass today's quiz question",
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
<title>Daily Quiz</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 0; padding: 20px; background: #fafaf9; color: #18181b; }
  .card { background: #fff; border: 1px solid #e4e4e7; border-radius: 18px; padding: 18px; margin: 14px 0; }
  .badge { display: inline-block; padding: 4px 10px; border-radius: 999px; background: #f4f4f5; font-size: 12px; font-weight: 600; }
  .opt { width: 100%; text-align: left; font: inherit; padding: 12px 14px; margin: 8px 0 0; border-radius: 12px; border: 1px solid #e4e4e7; background: #fff; color: #18181b; cursor: pointer; }
  .opt.correct { border-color: #16a34a; background: #f0fdf4; }
  .opt.wrong { border-color: #dc2626; background: #fef2f2; }
  button.primary { width: 100%; font: inherit; font-weight: 600; padding: 13px; margin-top: 12px; border-radius: 999px; border: 0; background: #18181b; color: #fff; cursor: pointer; }
  button.primary:disabled { opacity: 0.45; cursor: default; }
  #feedback, #status { font-size: 13px; color: #52525b; margin: 10px 0 0; }
</style>
</head>
<body>
  <h1 style="margin:0;font-size:22px;">Daily Quiz</h1>
  <div class="card">
    <span class="badge" id="progress">Question 1 of 4</span>
    <p id="question" style="font-size:17px;font-weight:600;margin:14px 0 8px;"></p>
    <div id="options"></div>
    <p id="feedback"></p>
    <button class="primary" id="next-btn" disabled>Complete & Check In</button>
    <p id="status"></p>
  </div>
<script>
  var KEY = "daily_quiz_rounds_v1";
  var BANK = [
    { q: "How many minutes are in one quarter hour?", opts: ["10", "15", "20", "25"], answer: 1 },
    { q: "Which habit loop step happens right after a cue?", opts: ["Craving", "Reward", "Reset", "Archive"], answer: 0 },
    { q: "What is the minimum network value for an offline mini app?", opts: ["\"off\"", "\"none\"", "false", "\"local\""], answer: 1 },
    { q: "Which Bridge error code means the user declined consent?", opts: ["4001", "4200", "4290", "-32601"], answer: 0 }
  ];
  var rounds = 0;
  var passed = false;

  function call(method, params) {
    if (!window.aksa || typeof window.aksa.request !== "function") {
      var err = new Error("Outside Aksa host");
      err.code = "no_host";
      return Promise.reject(err);
    }
    return window.aksa.request({ method: method, params: params || {} });
  }

  function render() {
    var idx = rounds % BANK.length;
    var item = BANK[idx];
    document.getElementById("progress").textContent = "Question " + (idx + 1) + " of " + BANK.length + " (Done: " + rounds + ")";
    document.getElementById("question").textContent = item.q;
    document.getElementById("feedback").textContent = "";
    document.getElementById("next-btn").disabled = true;
    passed = false;

    var container = document.getElementById("options");
    container.innerHTML = "";
    item.opts.forEach(function (label, optIndex) {
      var btn = document.createElement("button");
      btn.className = "opt";
      btn.textContent = label;
      btn.addEventListener("click", function () {
        if (passed) return;
        var all = container.querySelectorAll(".opt");
        for (var i = 0; i < all.length; i++) all[i].className = "opt";
        if (optIndex === item.answer) {
          btn.className = "opt correct";
          passed = true;
          document.getElementById("feedback").textContent = "Correct! Tap below to advance and check in.";
          document.getElementById("next-btn").disabled = false;
        } else {
          btn.className = "opt wrong";
          document.getElementById("feedback").textContent = "Not quite. Try another answer.";
        }
      });
      container.appendChild(btn);
    });
  }

  call("storage.get", { key: KEY }).then(function (res) {
    rounds = Number(res && res.value) || 0;
    render();
  }).catch(function () {
    render();
  });

  document.getElementById("next-btn").addEventListener("click", function () {
    if (!passed) return;
    var finishedQ = BANK[rounds % BANK.length].q;
    rounds += 1;
    call("storage.set", { key: KEY, value: String(rounds) }).catch(function () {});
    var statusEl = document.getElementById("status");
    statusEl.textContent = "Checking in...";
    call("context.get").then(function (ctx) {
      if (!ctx || !ctx.actionId) {
        statusEl.textContent = "Passed! Open from an Action to post proof.";
        return null;
      }
      return call("actions.checkIn", {
        actionId: ctx.actionId,
        summary: "Passed quiz #" + rounds + ": " + finishedQ
      }).then(function () {
        statusEl.textContent = "Checked in to your Action.";
      });
    }).catch(function (err) {
      if (err && err.code === 4001) statusEl.textContent = "Permission denied. Enable check-in in Settings.";
      else statusEl.textContent = "Progress saved locally; check-in could not be sent.";
    });
    render();
  });
</script>
</body>
</html>
```

## Ship It

### Via AI Agent (`build_mini_app`)

> Use the Aksa MCP `build_mini_app` prompt to create a Mini App with this idea: "A daily quiz mini app with an embedded 4-question bank that validates the user's answer before advancing to the next question and checking in to the linked Action."

### Via Manual Upload

1. Create a draft app in **Developer Studio** (`/developers/apps`).
2. Save `manifest.json` and `index.html`, upload them, and verify automatic checks pass.

## Test Checklist

- Wrong answer highlights red and keeps **Complete & Check In** disabled.
- Correct answer highlights green and enables **Complete & Check In**.
- Reopening before answering shows the exact same question (never advances on open).
- Completing advances `daily_quiz_rounds_v1` and wraps cleanly after question 4.

## Variations

| Variation | What to change |
|---|---|
| Written answer | Replace option buttons with a `<textarea>` and check against normalized keywords |
| Multi-question pass | Require 3 correct answers before unlocking check-in |
| Explanation card | Show a `why` string from each `BANK` item after a correct answer |
