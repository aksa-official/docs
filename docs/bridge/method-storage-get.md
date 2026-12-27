---
title: storage.get
tab: bridge
group: Data Methods
order: 25
pitch: Reads one value from your app's own storage on the phone.
generated: true
---

Reads a text value by key. Storage is per app and per account on the device: another app cannot read it.

| Property | Value |
|---|---|
| Scope | None (open method) |
| Who can use it | Any developer |
| Status | Available |

## Parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `key` | string | Yes | A key is 1 to 128 characters: letters, digits and `. _ : -`. |

## Result

| Field | Type | Description |
|---|---|---|
| `value` | string or null | The stored text, or `null` when the key has never been set. |

## Errors

| Code | When |
|---|---|
| `-32602` | A parameter is missing, has the wrong type or is over its limit. |
| `4200` | Storage cannot be written: there is no signed-in account, or the device store failed. |
| `4290` | More than 30 requests in 10 seconds. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
const { value } = await window.aksa.request({ method: "storage.get", params: { key: "glasses" } });
const glasses = value === null ? 0 : Number(value);
```

### With AksaMini

If your page embeds [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js), use its wrapper:

```js
const state = await AksaMini.store.getJSON("state", { glasses: 0 });
```

## Notes

- Store text. Turn numbers and objects into text yourself (`JSON.stringify`, `JSON.parse`).
- A key nobody has set is not an error: you get `value: null`.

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
