---
title: Make Your App Repeatable
tab: guides
group: Patterns
order: 15
pitch: Give your app a level and a next unit with the shared Loop, so every visit is new.
---

Aksa habits are built to be repeated day after day. The shared **Loop** helper in `aksa-mini.js` gives any Mini App honest progression: one **round** equals one completed unit of the habit, finishing a round unlocks the next unit, and cumulative rounds map to levels.

All official starter apps use this pattern. Browse working implementations in [Examples](/docs/mini-apps/examples/examples-overview).

> [!CHECKPOINT] Level Thresholds
> Default levels advance at `0`, `3`, `7`, `14`, `30`, `60`, `100`, and `200` completed rounds (`Seed`, `Sprout`, `Steady`, `Rooted`, `Grounded`, `Flourishing`, `Evergreen`, `Timeless`). Pass a `names` array of exactly 8 strings to customize them.

## The Idea

- A round advances **only when it is completed**, never when the app is opened. Opening the app twice before finishing shows the same unit. This keeps levels honest: a person cannot gain a level by opening and closing the app.
- **Content apps** walk a real sequence: a verse, a decade, a puzzle, a prompt. The next unit unlocks when this one is done.
- **Counter apps** complete one round for each day the daily target is met, and show a short note that stays the same all day.
- Level comes from completed rounds: 0, 3, 7, 14, 30, 60, 100 and 200.

## The Loop In Code

```js
const A = AksaMini;

A.loop("quran", {
  unit: "Ayah",                          // the label in the strip: "Ayah 12"
  seed: () => daysAlreadyDone,           // rounds to start from for people with history
}).then((loop) => {
  const index = loop.unit(AYAT.length);  // which unit to show right now
  show(AYAT[index]);
  loop.render(document.getElementById("loop"));
  button.onclick = () =>
    loop.complete().then((r) => {        // r = { advanced, rounds, level, leveledUp }
      loop.render(document.getElementById("loop"), r);
      show(AYAT[loop.unit(AYAT.length)]);
    });
});
```

| Call | What it does |
|---|---|
| `AksaMini.loop(key, options)` | Loads the loop for your app. Returns a promise of the loop. |
| `loop.unit(length, shuffle)` | The index of the unit to show. Sequential by default. With `shuffle: true` it never repeats inside a cycle. |
| `loop.complete()` | Finishes the current round and returns `{ advanced, rounds, level, leveledUp }`. |
| `loop.render(element, result)` | Draws the Level strip, with an All Levels list. Pass the result of `complete()` to show the level-up line. |
| `loop.rounds()`, `loop.level()` | The completed rounds, and the level with its name and what is needed next. |
| `loop.doneToday()` | `true` when a round was already completed today. |

### Options

| Option | Meaning |
|---|---|
| `unit` | The label in the strip, for example `"Ayah"` or `"Day"`. |
| `oncePerDay` | A round completes at most once per day. Use it for counter apps. |
| `seed` | A number, or a function returning a number or a promise. Rounds to start from when the app has no loop yet. |
| `names` | Exactly eight level names, to replace the defaults (Seed, Sprout, Steady, Rooted, Grounded, Flourishing, Evergreen, Timeless). |

## Do Not Lose People With History

When you add the Loop to an app that already has users, pass a `seed` that counts what they already did, for example the number of days they logged. They keep their level, and your content still starts at its beginning, so nobody skips what they never saw.

## What To Put In A Round

| Your app is | One round is | Example |
|---|---|---|
| A reading or recitation | One passage read | [Qur'an Daily](/docs/mini-apps/examples/qur-an-daily) |
| A practice with a count | One finished set | [Dzikir Counter](/docs/mini-apps/examples/dzikir-counter) |
| A puzzle | One solved puzzle | [Daily Puzzle](/docs/mini-apps/examples/daily-puzzle) |
| A daily target | One day the target is met | [Water Intake](/docs/mini-apps/examples/water-intake) |

## Rules For Your Content

- **Real sources only for scripture or liturgy.** Fetch the text from a source you can cite at build time, embed it, and name it on the page. Never type scripture from memory.
- **No claims you cannot back.** No medical, religious-ruling or spiritual-reward promises in notes you write.
- **No network at run time.** Everything is embedded in the one file.
