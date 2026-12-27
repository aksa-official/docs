---
title: clipboard.write
tab: bridge
group: Share Methods
order: 29
pitch: Copies text to the clipboard.
generated: true
---

Writes text to the phone's clipboard.

| Property | Value |
|---|---|
| Scope | None (open method) |
| Who can use it | Any developer |
| Status | Available |

## Parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `text` | string | Yes | Up to 16,384 characters. |

## Result

| Field | Type | Description |
|---|---|---|
| `ok` | boolean | `true` when the text was copied. |

## Errors

| Code | When |
|---|---|
| `-32602` | A parameter is missing, has the wrong type or is over its limit. |
| `4200` | The phone could not do it right now. |
| `4290` | More than 30 requests in 10 seconds. |

See [Error Codes](/docs/mini-apps/reference/error-codes) for every code and how they reach your page.

## Example

```js
await window.aksa.request({ method: "clipboard.write", params: { text: shareLink } });
toast("Copied");
```

### With AksaMini

If your page embeds [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js), use its wrapper:

```js
const copied = await AksaMini.copy(shareLink);
```

## Notes

- There is no clipboard read method. Your app can put text on the clipboard but cannot see what is on it.
- Every successful write shows the person a notice ("<App> copied to the clipboard"), and writes are limited to one every 2 seconds (error `4290`). Copy only when the person asks, for example from a Copy button.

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
