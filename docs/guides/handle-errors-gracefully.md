---
title: Handle Errors Gracefully
tab: guides
group: Patterns
order: 17
pitch: Build an app that keeps working when a call is refused, unavailable or too fast.
---

A bridge call can fail, and most of the time that is completely normal: the person tapped Cancel, the phone cannot do it yet, or an older version of Aksa does not know the method. Think of a good error handler like a helpful clerk—instead of shutting the door, it explains what happened in plain words and offers the next best option. This guide builds a small notes app that answers each failure with a clear message and a fallback.

Read [Error Codes](/docs/mini-apps/reference/error-codes) first if you have not. This guide uses the five outcomes you will meet most:

| Code / Result | Plain-Language Meaning | Recommended Fallback |
| --- | --- | --- |
| `4001` | The person denied permission. | Explain how to re-enable it in **Settings -> Connected Apps**. Never prompt in a loop. |
| `4200` | The host cannot run this method yet. | Hide the feature or fall back to an open method (e.g. `clipboard.write`). |
| `4290` | Rate limit reached (30 requests / 10 s). | Ask the person to wait a moment and retry. |
| `-32601` | Unknown method on this host version. | Treat the same as `4200` so older apps stay usable. |
| `ok: false` (`storage.set`) | Local storage quota is full. | Ask the person to shorten or delete saved items. |

### Typical Bridge Error Envelope

```json
// Rejected: consent denied (4001)
{
  "jsonrpc": "2.0",
  "id": "checkin-1",
  "error": {
    "code": 4001,
    "message": "The person did not allow this"
  }
}

// Rejected: rate limited (4290)
{
  "jsonrpc": "2.0",
  "id": "save-2",
  "error": {
    "code": 4290,
    "message": "Too many requests"
  }
}

// Resolved (not rejected): storage quota full
{
  "jsonrpc": "2.0",
  "id": "save-3",
  "result": {
    "ok": false,
    "reason": "quota"
  }
}
```

> [!NOTE] Never Display Raw Error Messages
> Error strings can change across app versions. Match on numeric `code` values and show short, calm messages written for people.

## Step 1: The Manifest

```json manifest.json
{
  "manifestVersion": 1,
  "id": "progress-note",
  "name": "Progress Note",
  "version": "1.0.0",
  "author": "Your Name",
  "description": "Write a short note about today, save it, share it and check in.",
  "category": "productivity",
  "entry": "index.html",
  "icon": "icon.svg",
  "ageRating": 4,
  "url": "https://apps.aksaspace.com/app/progress-note",
  "bridge": {
    "version": 1,
    "scopes": ["actions.checkin"],
    "methods": ["actions.checkIn", "clipboard.write", "context.get", "share.open", "storage.get", "storage.set"]
  },
  "action": { "title": "Write today's note", "minMinutes": 1, "proof": "mini_app" },
  "data": { "network": "none" }
}
```

## Step 2: One Function For Every Call

Wrap the bridge once. It never throws: it returns what happened, so the rest of the page reads straight through.

```html index.html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Progress Note</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 0; padding: 24px; background: #fefefe; color: #111; }
  textarea { width: 100%; min-height: 96px; font: inherit; padding: 12px; border-radius: 12px; border: 1px solid #ddd; box-sizing: border-box; }
  button { font: inherit; padding: 10px 18px; border-radius: 999px; border: 1px solid #ddd; background: #111; color: #fff; margin: 8px 8px 0 0; }
  #status { margin-top: 12px; color: #555; min-height: 1.5em; }
</style>
</head>
<body>
<h1>Progress Note</h1>
<textarea id="note" placeholder="What did you do today?"></textarea>
<div>
  <button id="save">Save</button>
  <button id="share">Share</button>
  <button id="checkin">Check In</button>
</div>
<p id="status" role="status"></p>
<script>
  var NOTE_KEY = "note";

  // Never throws. Resolves { ok, data, code }.
  function bridge(method, params) {
    if (!window.aksa) return Promise.resolve({ ok: false, code: "no_host" });
    return window.aksa.request({ method: method, params: params || {} }).then(
      function (data) { return { ok: true, data: data }; },
      function (err) { return { ok: false, code: err && err.code }; }
    );
  }

  // One place that turns a failure into words for the person. Never show the raw message.
  function explain(what, code) {
    if (code === 4001) return "You chose not to allow " + what + ". You can change that in Settings, under Connected Apps.";
    if (code === 4200 || code === -32601 || code === "no_host") return what.charAt(0).toUpperCase() + what.slice(1) + " is not available here.";
    if (code === 4290) return "Too many taps. Wait a moment and try again.";
    return "Something went wrong with " + what + ". Try again.";
  }

  function say(text) { document.getElementById("status").textContent = text; }
  var noteEl = document.getElementById("note");

  bridge("storage.get", { key: NOTE_KEY }).then(function (r) {
    if (r.ok && r.data && r.data.value) noteEl.value = r.data.value;
  });

  document.getElementById("save").addEventListener("click", function () {
    bridge("storage.set", { key: NOTE_KEY, value: noteEl.value }).then(function (r) {
      if (!r.ok) return say(explain("saving", r.code));
      // A full quota is a normal result, not an error.
      if (r.data && r.data.ok === false) return say("Storage is full. Shorten the note and save again.");
      say("Saved.");
    });
  });

  document.getElementById("share").addEventListener("click", function () {
    var text = noteEl.value;
    bridge("share.open", { text: text }).then(function (r) {
      if (r.ok) return say("");
      // Fall back to the clipboard when the share sheet is not there.
      bridge("clipboard.write", { text: text }).then(function (c) {
        say(c.ok ? "Copied. Paste it where you like." : "Copy the note by hand.");
      });
    });
  });

  document.getElementById("checkin").addEventListener("click", function () {
    bridge("context.get").then(function (ctx) {
      var actionId = ctx.ok && ctx.data ? ctx.data.actionId : undefined;
      return bridge("actions.checkIn", { actionId: actionId, summary: noteEl.value.slice(0, 280) });
    }).then(function (r) {
      say(r.ok ? "Checked in." : explain("check-in", r.code));
    });
  });
</script>
</body>
</html>
```

## Step 3: What To Notice

- **The wrapper never throws.** Every handler reads `r.ok` instead of nesting `try` and `catch`.
- **`ok: false` is not an error.** `storage.set` resolves normally when the storage is full, so check `r.data.ok` as well as `r.ok`.
- **One function words every failure.** A refusal (`4001`) and "not available" (`4200`) read differently, because the person can fix one and not the other.
- **The fallback is part of the feature.** When the share sheet is missing, the app copies the text instead of giving up.
- **A person who said no stays at no.** The app tells them where to change it and never asks again in a loop. See [Error Codes](/docs/mini-apps/reference/error-codes).
- **Outside Aksa the page still works.** With no `window.aksa` the wrapper reports `no_host` and the messages say "not available here".

## Step 4: Test The Failures

Failures are easy to skip because they are hard to cause. Cause them:

- Open the page as a plain file. Every button should answer with a message, not do nothing.
- In the [simulator](/docs/mini-apps/guides/local-testing), watch what each call returns and check that every button leaves a message on the page.
- On a phone, tap Save and Check In many times in a row to reach the rate limit (30 requests in 10 seconds) and check that the message is calm. See [Limits And Quotas](/docs/mini-apps/reference/limits-and-quotas).

> [!CHECKPOINT] Before You Submit
> Confirm every button shows a calm message when `window.aksa` is missing (`no_host`), when a permission is denied (`4001`), when a feature is unavailable (`4200`), and when `storage.set` returns `ok: false`.

> [!TIP] Test The `no_host` Path In A Normal Browser
> Open `index.html` directly in a desktop browser where `window.aksa` is undefined. Every button should show a calm fallback message instead of throwing an unhandled Promise rejection.

## Next Steps

Build the habit side with [Build A Daily Content App](/docs/mini-apps/guides/build-a-daily-content-app), review persistence limits in [Storage And Context](/docs/mini-apps/bridge/storage-and-context), and read [Production Readiness](/docs/mini-apps/guides/production-readiness) before you submit.
