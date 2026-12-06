---
title: Storage And Context
tab: bridge
group: Building With The Bridge
order: 4
pitch: Where your app keeps data and what it can learn about where it was opened.
---

## Storage

Your app has its own storage on the person's device. It is per app: another app cannot read it, and your app gets no Aksa cookies.

| Method | What it does |
|---|---|
| `storage.get` | Reads a value by key. |
| `storage.set` | Writes a value by key. |
| `storage.remove` | Removes a key. |

These are open methods: no scope and no permission prompt.

```js
window.aksa.request({ method: "storage.set", params: { key: "glasses", value: "3" } })
```

> [!WARNING] Use The Bridge, Not localStorage
> Served apps run in a sandbox where direct DOM storage may not work. The automatic checks warn when a page uses `localStorage` directly.

Keys are 1 to 128 characters made of letters, digits and `. _ : -`. Store text, and turn numbers and objects into text yourself (or use `AksaMini.store.getJSON` and `AksaMini.store.setJSON` from [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js)).

## Context

`context.get` returns the bridge version `v`, the `appId`, your per-app pseudonymous `userId`, and the `actionId` and `roomId` when the app was opened from an Action or a Room. The `userId` is `null` until the person grants `profile.basic`, which is not open to developer apps yet, so for now it is always `null` in a developer app. It is stable for your app and means nothing in any other app. See [User Identity And Email](/docs/mini-apps/reference/user-identity-and-email).

## Sharing And Closing

`share.open` opens the share sheet, `clipboard.write` copies text, and `ui.close` closes your app. All three are open methods.
