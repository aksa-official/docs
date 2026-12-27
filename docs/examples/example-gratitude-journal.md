---
title: Gratitude Journal
tab: examples
group: Mind
order: 95
pitch: Write three things you are grateful for, with a fresh idea each time. Each saved entry unlocks the next prompt and levels you up. Entries stay on the phone and are never posted.
generated: true
---

| Property | Value |
|---|---|
| Id | `gratitude-journal` |
| Category | Mind |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin` |
| Network | None |

## What It Teaches

The Gratitude Journal starter app demonstrates two core patterns: a rotating prompt pool that avoids repeats within a cycle, and private user writing stored strictly on-device via [`storage.set`](/docs/mini-apps/bridge/storage-set).

> [!CHECKPOINT] Privacy By Default
> Journal entries never leave the phone and are never sent to a check-in summary. When calling [`actions.checkIn`](/docs/mini-apps/bridge/actions-checkin), pass only a neutral summary such as `"Completed today's gratitude entry"`.

## How It Uses The Loop

The app calls the shared Loop with a `Prompt` unit so each saved entry unlocks the next prompt and advances the level. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, { unit: "Prompt", seed: entryDays }).then((loop) => {
  const prompt = PROMPTS[loop.unit(PROMPTS.length, true)];
  showPrompt(prompt);
  loop.render(document.getElementById("loop"));
});
```

Passing `true` as the second argument to `loop.unit(length, true)` shuffles the prompt pool without repeating any prompt inside the current cycle.

## The Action It Is Built For

The app is made for an Action like “write 3 things I'm grateful for” in a Room named “Gratitude”, with a minimum of 2 minutes on the page.

```js
// Neutral check-in summary: never include private journal text
await window.aksa.request({
  method: "actions.checkIn",
  params: {
    actionId: ctx.actionId,
    summary: "Saved 3 gratitude entries"
  }
});
```

## Bridge Methods It Declares

- [`actions.checkIn`](/docs/mini-apps/bridge/actions-checkin)
- [`clipboard.write`](/docs/mini-apps/bridge/clipboard-write)
- [`context.get`](/docs/mini-apps/bridge/context-get)
- [`permissions.request`](/docs/mini-apps/bridge/permissions-request)
- [`share.open`](/docs/mini-apps/bridge/share-open)
- [`storage.get`](/docs/mini-apps/bridge/storage-get)
- [`storage.remove`](/docs/mini-apps/bridge/storage-remove)
- [`storage.set`](/docs/mini-apps/bridge/storage-set)
- [`ui.close`](/docs/mini-apps/bridge/ui-close)

## Related

- [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable)
- [Build Your First App](/docs/mini-apps/guides/build-your-first-app)
- [Examples Overview](/docs/mini-apps/examples/examples-overview)
