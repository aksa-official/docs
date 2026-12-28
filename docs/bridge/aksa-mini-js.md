---
title: aksa-mini.js
tab: bridge
group: Runtime Helper
order: 5
pitch: The small helper that wraps the bridge and falls back to the browser when there is no host.
---

The 15 official starter apps share one zero-dependency helper, `mini-apps/_shared/aksa-mini.js`. It exposes `window.AksaMini` and wraps the raw `window.aksa` bridge with browser fallbacks so the exact same HTML file runs inside Aksa, inside an uploaded Action page, and in a plain browser tab without rewriting your app logic for each environment.

> [!NOTE] Inline Only
> Mini apps cannot load external scripts or stylesheets. Paste `aksa-mini.js` and `aksa-mini.css` directly into your single `index.html` file instead of referencing them with `src=` or `href=`. See [Download And Use It](#download-and-use-it).

## Quick Example

```js
AksaMini.ready(async function () {
  const mode = AksaMini.mode(); // "host" | "page" | "web"
  const saved = await AksaMini.store.getJSON("state", { count: 0 });
  saved.count += 1;
  await AksaMini.store.setJSON("state", saved);

  if (mode === "host") {
    const ctx = await AksaMini.context();
    if (ctx && ctx.actionId) {
      await AksaMini.checkIn({ summary: "Counted " + saved.count });
    }
  }
});
```

## What It Gives You

| Helper | What it does |
|---|---|
| `AksaMini.ready(fn)` | Runs `fn` once the host (or browser DOM) is ready. |
| `AksaMini.mode()` | Returns `host` inside the Aksa mini app host, `page` inside an uploaded Action page, or `web` in a plain browser. |
| `AksaMini.call(method, params)` | Calls a raw bridge method (`window.aksa.request`). Rejects with `code: "no_host"` outside Aksa. |
| `AksaMini.store` | `get(key)`, `set(key, value)`, `remove(key)`, plus `getJSON(key, fallback)` and `setJSON(key, value)`. Uses the bridge in the host and falls back to `localStorage` in a browser. |
| `AksaMini.context()` | Cached `context.get` result (`{ v, appId, userId, actionId, roomId }`), or `null` outside Aksa. |
| `AksaMini.checkIn(arg, options)` | Sends `actions.checkIn` (`actionId`, `roomId`, `title`, `score`, `summary`, `proofData`). Aliases: `completeAction(options)` and `submitProof(options)`. |
| `AksaMini.mountActionLink(el, key, opts)` | Renders a Check In button inside an Action, or a one-time "Link an Action" input outside one. |
| `AksaMini.requestPermissions(scopes)` | Calls `permissions.request` and returns `{ supported, results }` (`granted` \| `denied` \| `unavailable`). |
| `AksaMini.share(text, url)` | Opens `share.open` in Aksa, `navigator.share` on modern browsers, or falls back to clipboard copy. |
| `AksaMini.copy(text)` | Calls `clipboard.write` in Aksa or `navigator.clipboard.writeText` in a browser; resolves `true` \| `false`. |
| `AksaMini.parseActionId(input)` | Turns an Action share link (`aksaspace.com/action/<id>`) or bare id into the Action id, or `null`. |
| `AksaMini.dayKey(date)` / `addDays(key, n)` | Formats `YYYY-MM-DD` local day keys and shifts them by `n` days. |
| `AksaMini.streak(doneDays, today)` | Days in a row up to today, or up to yesterday when today is not done yet. |
| `AksaMini.toast(message)` / `esc(text)` | Shows a brief status toast (`role="status"`) and HTML-escapes text safely. |
| `AksaMini.close()` | Closes the mini app via `ui.close`. |
| `AksaMini.loop(key, options)` | Gives the app rounds, levels and a next unit. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable). |
| `AksaMini.loopLevel(rounds, names)` | The level, its name and what is needed for the next one, for a number of rounds. |
| `AksaMini.loopUnit(rounds, length, shuffle)` | The index of the unit to show for a round, sequential or shuffled without repeats. |

## Check In

Inside an Action, `context()` returns an `actionId`, so you can check in without asking the user to link anything. Outside an Action the helper shows a "Link An Action" row where the person pastes the Action link once.

```js
const ctx = await AksaMini.context();
if (ctx && ctx.actionId) {
  const res = await AksaMini.checkIn({
    title: "Daily Water Log",
    score: 8,
    summary: "8 glasses today",
  });
  // { ok: true }
}
```

## Gate Features On Answers

`requestPermissions` returns one answer per scope: `granted`, `denied` or `unavailable`. A host without the method resolves `supported: false`. Gate features on the answers, not on the call succeeding.

```js
const { supported, results } = await AksaMini.requestPermissions([
  "notifications",
  "location.whenInUse",
]);
// {
//   supported: true,
//   results: { notifications: "granted", "location.whenInUse": "denied" }
// }

if (supported && results.notifications === "granted") {
  enableReminders();
}
```

## Runtime Mode Comparison

| Mode | Where It Runs | Storage Backend | Check-In Behavior |
|---|---|---|---|
| `"host"` | Aksa Mini App host / Studio Simulator | Bridge `storage.*` | Calls `actions.checkIn` automatically when `actionId` is present. |
| `"page"` | Uploaded Action page | Browser `localStorage` | Shows Action link helper when needed. |
| `"web"` | Plain browser tab | Browser `localStorage` | Runs standalone for local testing. |

> [!TIP] Design For All Three Modes
> Check `AksaMini.mode()` (`"host"`, `"page"`, or `"web"`) when rendering optional controls so your app stays useful in a plain browser tab without showing dead buttons.

> [!CHECKPOINT] Checkpoint
> - `aksa-mini.js` is pasted inline inside `<script>`—no external `src=` tags.
> - Storage calls go through `AksaMini.store` so browser testing falls back to `localStorage`.
> - Permission-gated features check the per-scope answer (`granted` \| `denied` \| `unavailable`).

See also [Bridge Overview](/docs/mini-apps/bridge/bridge-overview), [Actions And Check-In](/docs/mini-apps/bridge/actions-and-check-in), and [Storage And Context](/docs/mini-apps/bridge/storage-and-context).

## Download And Use It

- [aksa-mini.js](/sdk/aksa-mini.js): the helper.
- [aksa-mini.css](/sdk/aksa-mini.css): the base style the starter apps use (optional).

Your page must stay one file, so paste the contents in rather than linking to them. Put the helper in its own `<script>` block before your own script, and the style inside `<style>`:

```html
<style>
  /* aksa-mini:css:start */
  ...contents of aksa-mini.css...
  /* aksa-mini:css:end */
</style>

<script>
  /* aksa-mini:js:start */
  ...contents of aksa-mini.js...
  /* aksa-mini:js:end */
</script>
<script>
  AksaMini.ready(function () {
    // your app
  });
</script>
```

The helper makes no network calls and uses no inline handlers. These are the same files the official starter apps embed, and they are kept in step with them.
