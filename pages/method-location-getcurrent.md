---
title: location.getCurrent
tab: bridge
group: Device Methods
order: 37
pitch: Reads the current location while the app is open.
generated: true
---

Returns the phone's location while the person is using the app.

> [!WARNING] Not Open Yet
> The `location.foreground` scope is not open to developer apps yet. We are opening sensitive permissions step by step. For now apps can use check-in and calendar. A submission that declares it is rejected, and the phone refuses the method for developer apps with error `4200`. Opening soon.

| Property | Value |
|---|---|
| Scope | `location.foreground` |
| Who can use it | Not open yet (opening soon) |
| Status | Not open yet: answers `4200` for developer apps |

## Parameters

Not defined yet. The parameters are set when the method ships.

## Result

Not defined yet. The result is set when the method ships.

## Errors

| Code | When |
|---|---|
| `4001` | The person said no, now or earlier. |
| `4200` | Always for developer apps today: the scope is not open yet. |
| `4290` | More than 30 requests in 10 seconds. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
// Reserved: this answers 4200 today. Handle it so your app works either way.
try {
  await window.aksa.request({ method: "location.getCurrent" });
} catch (e) {
  if (e.code === 4200) useFallback();
}
```

## Notes

- You can declare the scope in your manifest, and it is reviewed like any other. Do not make a feature depend on this method while it is reserved (`4200`); check [bridge.version](/docs/mini-apps/bridge/bridge-version) and handle `4200` gracefully.
- When it ships, the first call opens a consent sheet and the person can revoke it in Settings > Connected Apps.
- It needs a verified developer.

## Used By

- [Sholat Tracker](/docs/mini-apps/examples/sholat-tracker)
