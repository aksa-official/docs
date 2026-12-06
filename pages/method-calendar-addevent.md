---
title: calendar.addEvent
tab: bridge
group: Device Methods
order: 42
pitch: Adds an event to the calendar.
generated: true
---

Adds an event to the person's calendar.

> [!WARNING] Reserved
> This method is part of the contract but does not run in the Aksa app yet. Today it answers error `4200`. Handle that error so your app works either way.

| Property | Value |
|---|---|
| Scope | `calendar.write` |
| Who can use it | Any developer |
| Status | Reserved: answers `4200` today |

## Parameters

Not defined yet. The parameters are set when the method ships.

## Result

Not defined yet. The result is set when the method ships.

## Errors

| Code | When |
|---|---|
| `4001` | The person said no, now or earlier. |
| `4200` | Always today: the Aksa app has no handler for this method yet. |
| `4290` | More than 30 requests in 10 seconds. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
// Reserved: this answers 4200 today. Handle it so your app works either way.
try {
  await window.aksa.request({ method: "calendar.addEvent" });
} catch (e) {
  if (e.code === 4200) useFallback();
}
```

## Notes

- You can declare the scope in your manifest, and it is reviewed like any other. Do not make a feature depend on this method while it is reserved (`4200`); check [bridge.version](/docs/mini-apps/bridge/bridge-version) and handle `4200` gracefully.
- When it ships, the first call opens a consent sheet and the person can revoke it in Settings > Connected Apps.

## Used By

No starter app calls this method yet.
