---
title: Sholat Tracker
tab: examples
group: Faith
order: 22
pitch: Today's prayer times (calculated on the phone, Kemenag style) and a check-off for Subuh, Dzuhur, Ashar, Maghrib and Isya, with an all-5 streak.
generated: true
---

| Property | Value |
|---|---|
| Id | `sholat-tracker` |
| Category | Faith |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin`, `location.foreground` (Aksa app only, not open to developer apps yet) |
| Network | None |

## What It Teaches

The Sholat Tracker starter app combines a daily 5-prayer checklist (Subuh, Dzuhur, Ashar, Maghrib, Isya) with on-device Kemenag-style prayer-time calculation and an all-5 streak.

> [!NOTE] Restricted Scope Fallback
> `location.foreground` is reserved for Aksa first-party apps today. When [`location.getCurrent`](/docs/mini-apps/bridge/location-getcurrent) returns `4200` (`scope_not_open`) or permission is denied, fall back to a manual city selector so prayer times still compute offline.

## How It Uses The Loop

The app calls the shared Loop with `oncePerDay: true` so the daily round completes only once all five prayers are checked off. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, {
  unit: "Day",
  oncePerDay: true,
  seed: legacySeed,
  names: LEVEL_NAMES
});
```

```js
// Handling location.getCurrent when unavailable or denied
window.aksa.request({ method: "location.getCurrent" }).catch(() => {
  showCityPicker();
});
```

## The Action It Is Built For

The app is made for an Action like “pray all 5 prayers” in a Room named “Sholat 5 waktu”, with a minimum of 1 minute on the page.

## Bridge Methods It Declares

- [`actions.checkIn`](/docs/mini-apps/bridge/actions-checkin)
- [`clipboard.write`](/docs/mini-apps/bridge/clipboard-write)
- [`context.get`](/docs/mini-apps/bridge/context-get)
- [`location.getCurrent`](/docs/mini-apps/bridge/location-getcurrent)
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
