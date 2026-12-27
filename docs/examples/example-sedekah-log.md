---
title: Sedekah Log
tab: examples
group: Faith
order: 21
pitch: Log each sedekah (amount in Rupiah and an optional note), see this month's total and your giving streak. Private, no payments.
generated: true
---

| Property | Value |
|---|---|
| Id | `sedekah-log` |
| Category | Faith |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin` |
| Network | None |

## What It Teaches

The Sedekah Log starter app demonstrates a private personal ledger stored entirely on-device: users record an amount in Rupiah and an optional note, inspect the current month's total, and maintain a daily giving streak.

> [!CHECKPOINT] No Payments Or External Transfers
> Recording a sedekah entry is strictly local journaling. Never integrate payment SDKs, transfer links, or donation checkout flows; see [Payments And Ads](/docs/mini-apps/policies/payments-and-ads).

## How It Uses The Loop

The app calls the shared Loop with `oncePerDay: true` so logging multiple entries in one day advances the loop once. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, {
  unit: "Day",
  oncePerDay: true,
  seed: legacySeed,
  names: LEVEL_NAMES
});
```

```json
{
  "entries": [
    { "date": "2026-04-20", "amountIdr": 20000, "note": "Morning donation" }
  ]
}
```

## The Action It Is Built For

The app is made for an Action like “give sedekah” in a Room named “Sedekah harian”, with a minimum of 1 minute on the page.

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
