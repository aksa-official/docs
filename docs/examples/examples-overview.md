---
title: Examples Overview
tab: examples
group: Overview
order: 1
pitch: The official starter apps, what each one teaches and the Bridge methods it uses.
generated: true
---

Aksa ships **15 official starter mini apps**. Each is a single self-contained HTML file with no build step and no external network calls. Browse them to see real patterns for the Aksa Bridge, on-device storage, check-ins, and the [Loop](/docs/mini-apps/guides/make-your-app-repeatable).

> [!NOTE] Learn By Pattern
> Every starter app follows the exact same structure: inline `aksa-mini.css`, inline `aksa-mini.js`, a `manifest.json` declaring `actions.checkin`, and a Level strip that advances only when a unit is completed.

| App | Category | Teaches |
|---|---|---|
| [Bible Daily](/docs/mini-apps/examples/bible-daily) | Faith | A sequence that never repeats: one verse at a time through a whole book, with a reflection journal. |
| [Daily Puzzle](/docs/mini-apps/examples/daily-puzzle) | Learning | Content with difficulty that rises with level, and hand-off to a linked Action. |
| [Daily Steps](/docs/mini-apps/examples/daily-steps) | Health | A target app that reads health data when the host offers it and accepts typed input elsewhere. |
| [Dzikir Counter](/docs/mini-apps/examples/dzikir-counter) | Faith | A tap counter with programs: finish one to unlock the next. |
| [Focus Timer](/docs/mini-apps/examples/focus-timer) | Productivity | A timer that counts a day's focus and levels up by days. |
| [Gratitude Journal](/docs/mini-apps/examples/gratitude-journal) | Mind | A prompt pool that rotates without repeats, and private writing that never leaves the phone. |
| [Mantra Japa](/docs/mini-apps/examples/mantra-japa) | Faith | A fixed count (a mala of 108) that gates the next unit. |
| [Metta Meditation](/docs/mini-apps/examples/metta-meditation) | Faith | A sitting with a rotating focus: six targets, five wordings each. |
| [Qur'an Daily](/docs/mini-apps/examples/qur-an-daily) | Faith | A sourced text corpus walked in order, with a translation and a page tracker. |
| [Reading Log](/docs/mini-apps/examples/reading-log) | Mind | Progress against a target over a long task, plus a list of finished items. |
| [Rosary Daily](/docs/mini-apps/examples/rosary-daily) | Faith | A cycle of twenty units walked decade by decade. |
| [Sedekah Log](/docs/mini-apps/examples/sedekah-log) | Faith | A private log with a monthly total and a streak. |
| [Sholat Tracker](/docs/mini-apps/examples/sholat-tracker) | Faith | A daily checklist with a computed schedule and an all-complete streak. |
| [Water Intake](/docs/mini-apps/examples/water-intake) | Health | The simplest counter against a daily target, with a weekly chart. |
| [WhatsApp Check-In](/docs/mini-apps/examples/whatsapp-check-in) | Social | Writing a message and handing it to the share sheet. |

## What They Have In Common

- One file, no build step: the shared runtime (`aksa-mini.js`) and style are inlined. See [aksa-mini.js](/docs/mini-apps/bridge/aksa-mini-js).
- Data stays on the phone, saved through `storage.set` (or the page's own storage when opened as a plain page).
- Every app declares `actions.checkin` so the habit can check in to an Action.
- Every app grows with repetition: a Level strip, and a round that advances only when a unit is completed.
