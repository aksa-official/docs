---
title: Qur'an Daily
tab: examples
group: Faith
order: 18
pitch: Ayah of the day plus a page tracker for the 604-page mushaf: daily target, juz, streak and khatam estimate. Walks Juz Amma one ayah at a time: finish an ayah to unlock the next, and level up as you go.
generated: true
---

| Property | Value |
|---|---|
| Id | `quran-daily` |
| Category | Faith |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin` |
| Network | None |

## What It Teaches

The Qur'an Daily starter app demonstrates how to walk a sourced, sequential text corpus (Juz Amma) one ayah at a time alongside a translation and a 604-page mushaf progress tracker.

> [!WARNING] Source Attribution Required
> Scripture and translations must come from a verified source at build time, be embedded inside `index.html`, and cite that source on the page. Never type scripture from memory.

## How It Uses The Loop

Each finished ayah completes one round and unlocks the next sequential ayah. Passing `legacyDays` as `seed` preserves existing users' levels. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, { unit: "Ayah", seed: legacyDays }).then((loop) => {
  const idx = loop.unit(AYAT.length); // sequential (shuffle omitted)
  renderAyah(AYAT[idx]);
});
```

| Tracker Field | Purpose |
|---|---|
| `page` | Current position in the 604-page mushaf |
| `dailyTarget` | Pages per day used to estimate khatam date |
| `lastReadDate` | Local date string (`YYYY-MM-DD`) for streak calculation |

## The Action It Is Built For

The app is made for an Action like “read the Quran” in a Room named “Daily Quran”, with a minimum of 5 minutes on the page.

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
