---
title: storage.set
tab: bridge
group: Data Methods
order: 26
pitch: Writes one value to your app's own storage on the phone.
generated: true
---

Writes a text value by key. A write that would pass the app's quota is refused with `ok: false`, never an error.

| Property | Value |
|---|---|
| Scope | None (open method) |
| Who can use it | Any developer |
| Status | Available |

## Parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `key` | string | Yes | A key is 1 to 128 characters: letters, digits and `. _ : -`. |
| `value` | string | Yes | Text up to 65,536 characters. The whole app may keep about 256 KB in total. |

## Result

| Field | Type | Description |
|---|---|---|
| `ok` | boolean | `false` with `reason: "quota"` when the write did not fit. |
| `reason` | string | Present only with `ok: false`. |

## Errors

| Code | When |
|---|---|
| `-32602` | A parameter is missing, has the wrong type or is over its limit. |
| `4200` | Storage cannot be written: there is no signed-in account, or the device store failed. |
| `4290` | More than 30 requests in 10 seconds. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
const r = await window.aksa.request({
  method: "storage.set",
  params: { key: "state", value: JSON.stringify(state) },
});
if (!r.ok) showQuotaMessage();
```

### With AksaMini

If your page embeds [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js), use its wrapper:

```js
await AksaMini.store.setJSON("state", state);
```

## Notes

- Check `ok`. A full quota is a normal result, so handle it instead of assuming the save worked.
- Use this instead of `localStorage`: served apps run in a sandbox where direct DOM storage may not work.
- With no signed-in account the host answers `4200` for a write.

## Used By

- [Bible Daily](/docs/mini-apps/examples/bible-daily)
- [Daily Puzzle](/docs/mini-apps/examples/daily-puzzle)
- [Daily Steps](/docs/mini-apps/examples/daily-steps)
- [Dzikir Counter](/docs/mini-apps/examples/dzikir-counter)
- [Focus Timer](/docs/mini-apps/examples/focus-timer)
- [Gratitude Journal](/docs/mini-apps/examples/gratitude-journal)
- [Mantra Japa](/docs/mini-apps/examples/mantra-japa)
- [Metta Meditation](/docs/mini-apps/examples/metta-meditation)
- [Qur'an Daily](/docs/mini-apps/examples/qur-an-daily)
- [Reading Log](/docs/mini-apps/examples/reading-log)
- [Rosary Daily](/docs/mini-apps/examples/rosary-daily)
- [Sedekah Log](/docs/mini-apps/examples/sedekah-log)
- [Sholat Tracker](/docs/mini-apps/examples/sholat-tracker)
- [Water Intake](/docs/mini-apps/examples/water-intake)
- [WhatsApp Check-In](/docs/mini-apps/examples/whatsapp-check-in)
