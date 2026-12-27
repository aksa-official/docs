---
title: WhatsApp Check-In
tab: examples
group: Social
order: 144
pitch: Writes a daily check-in (Day N, habit, note) and sends it to your WhatsApp group through the share sheet. Counts your check-in streak.
generated: true
---

| Property | Value |
|---|---|
| Id | `whatsapp-checkin` |
| Category | Social |
| Version | 1.1.0 |
| Age rating | 4+ |
| Scopes | `actions.checkin`, `profile.basic` (Aksa app only, not open to developer apps yet) |
| Network | None |

## What It Teaches

The WhatsApp Check-In starter app formats a daily accountability message (`Day N`, habit name, optional note) and hands it to the native OS share sheet via [`share.open`](/docs/mini-apps/bridge/share-open) while counting the user's check-in streak.

> [!NOTE] Restricted Scope Fallback
> `profile.basic` is reserved for Aksa first-party apps today. If [`profile.get`](/docs/mini-apps/bridge/profile-get) is unavailable or declined, omit the display name or let the user type an optional signature line once and save it via [`storage.set`](/docs/mini-apps/bridge/storage-set).

## How It Uses The Loop

The app calls the shared Loop with `oncePerDay: true` so the day counter advances at most once per calendar day. See [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable).

```js
AksaMini.loop(KEY, {
  unit: "Day",
  oncePerDay: true,
  seed: legacySeed,
  names: LEVEL_NAMES
});
```

```js
// Hand off the formatted message to the system share sheet
await window.aksa.request({
  method: "share.open",
  params: { text: "Day " + rounds + " - Completed my daily habit." }
});
```

## The Action It Is Built For

The app is made for an Action like “check in to my WhatsApp group” in a Room named “WhatsApp accountability”, with a minimum of 1 minute on the page.

## Bridge Methods It Declares

- [`actions.checkIn`](/docs/mini-apps/bridge/actions-checkin)
- [`clipboard.write`](/docs/mini-apps/bridge/clipboard-write)
- [`context.get`](/docs/mini-apps/bridge/context-get)
- [`permissions.request`](/docs/mini-apps/bridge/permissions-request)
- [`profile.get`](/docs/mini-apps/bridge/profile-get)
- [`share.open`](/docs/mini-apps/bridge/share-open)
- [`storage.get`](/docs/mini-apps/bridge/storage-get)
- [`storage.remove`](/docs/mini-apps/bridge/storage-remove)
- [`storage.set`](/docs/mini-apps/bridge/storage-set)
- [`ui.close`](/docs/mini-apps/bridge/ui-close)

## Related

- [Make Your App Repeatable](/docs/mini-apps/guides/make-your-app-repeatable)
- [Build Your First App](/docs/mini-apps/guides/build-your-first-app)
- [Examples Overview](/docs/mini-apps/examples/examples-overview)
