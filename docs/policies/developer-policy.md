---
title: Developer Policy
tab: policies
group: Agreements
order: 1
pitch: What every mini app must and must not do, and what Aksa checks for you.
---

This is the plain-language rule list for anyone publishing an Aksa Mini App. Automatic checks enforce everything measurable on upload; a human reviewer evaluates content, accuracy, and intent.

> [!CHECKPOINT] Quick Policy Checklist
> - Self-contained `index.html` (≤ 2 MB) with a valid `manifest.json` and honest `ageRating`.
> - Only declared scopes requested—no inline handlers, external assets, or `eval`.
> - No third-party payment/ad code and no fake or automated check-ins.

## What Your App Must Do

- Be one self-contained `index.html`, 2 MB at most, with a valid `manifest.json`.
- Declare an honest content rating (`ageRating`). An unrated app is rejected.
- Declare every scope it uses and use only what it needs.
- Say what it does in its description, and say what it collects in a privacy notice that people can reach from the app.
- Work without the network. If it needs a network origin, declare it so it can be reviewed.

## What Your App Must Not Do

- Show unlawful, hateful, sexual, deceptive or harmful content, impersonate anyone, or ship malware.
- Track people beyond what you declared.
- Add payment or ad code, or link to payment pages. See [Payments And Ads](/docs/mini-apps/policies/payments-and-ads).
- Automate, script, or fake check-ins, self-deal, or prompt artificial short loops to farm engagement Stars (10 check-ins across 7 active days per Star). See [Earning Stars](/docs/mini-apps/monetization/earning-stars).
- Run scripts, styles, fonts or images from outside the file, call `eval`, or use inline event handlers. The host blocks them and the checks reject them.
- Reach for native features directly. Camera, location and the rest go through the consent-gated bridge.
- Try to link a person across apps or re-identify them from the pseudonymous id.

## Content You Must Get Right

- **Religious content**, such as prayer times or Qur'an text, must be accurate and respectful, and must cite its source where relevant.
- **Health apps** are wellness tools. They must not claim to diagnose or treat any condition.

## What Happens When A Rule Is Broken

See [Enforcement](/docs/mini-apps/policies/enforcement).

> [!NOTE] Where The Rules Come From
> These rules follow the [Developer Terms](/docs/mini-apps/policies/developer-terms) and the checks in [Automatic Checks](/docs/mini-apps/reference/automatic-checks). If they ever disagree, the Terms win.
