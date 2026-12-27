---
title: Mantra Japa
tab: examples
group: Faith
order: 16
pitch: Hindu digital 108 Japa Mala bead counter for sacred mantras (Gayatri & Maha Mrityunjaya) and daily Puja Trisandya tracker.
generated: true
---

Mantra Japa is a digital 108-bead Japa Mala counter for daily Hindu mantra practice (Gayatri and Maha Mrityunjaya) paired with a Puja Trisandya tracker. It models a fixed-length session where completing all 108 beads gates the next mala round.

| Property | Value |
|---|---|
| Id | `mantra-japa` |
| Category | Faith |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin` |
| Network | None |

## What It Teaches

- **Gated fixed count:** Only advance the completed Mala counter once the user reaches bead `108`.
- **Selectable practice modes:** Switch between mantras and Puja Trisandya windows without losing progress.
- **Large touch targets:** Keep the primary tap area easy to use eyes-closed on a phone screen.

## How It Uses The Loop

The app calls the shared Loop with these options. A round advances only when a full 108-bead mala is finished. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, { unit: "Mala", seed: legacyMalas });
```

### Example Mode Table

| Mode | Bead Goal | Typical Window |
| --- | --- | --- |
| Gayatri Mantra | 108 | Morning / Dawn |
| Maha Mrityunjaya | 108 | Evening / Dusk |
| Puja Trisandya | 3 windows | Dawn, Noon, Dusk |

> [!CHECKPOINT] Guard Against Accidental Double-Taps
> Debounce or space rapid taps only lightly so intentional counting stays responsive, and ask before resetting a partially completed mala.

## The Action It Is Built For

The app is made for an Action like “complete 108 mantra japa” in a Room named “Mantra Japa”, with a minimum of 5 minutes on the page.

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
