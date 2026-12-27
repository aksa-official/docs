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

A sourced text corpus walked in order, with a translation and a page tracker.

## How It Uses The Loop

The app calls the shared Loop with these options. A round advances only when a unit is finished. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, { unit: "Ayah", seed: legacyDays });
```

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
