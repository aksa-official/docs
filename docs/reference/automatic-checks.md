---
title: Automatic Checks
tab: reference
group: Manifest And Checks
order: 2
pitch: Every error and warning the submit checks can raise, and how to fix it.
---

Every Mini App bundle passes through automated validation in **App Checker**, during **Submit App**, and again on the server. Any **error** blocks submission immediately; **warnings** allow submission but are surfaced to human reviewers.

> [!NOTE] Run Checks Before Submitting
> Use the `check_mini_app` MCP tool or **App Checker** in Developer Studio to catch manifest and CSP issues locally before creating a submission version. See [Local Testing](/docs/mini-apps/guides/local-testing).

```json
{
  "ok": false,
  "errors": [
    "Scope \"location.foreground\" is not open yet"
  ],
  "warnings": [
    "The page uses localStorage directly; use the bridge storage methods instead."
  ]
}
```

## Errors

| Message starts with | Fix |
|---|---|
| `manifest.manifestVersion must be 1` | Set `"manifestVersion": 1`. |
| `manifest.id must be 2-48 lowercase letters, digits or dashes` | Rename the id. It must also match the app you submit to. |
| `manifest.ageRating is required to submit` | Add a whole number from 0 to 99. |
| `manifest.entry must be "index.html"` | Use one file named `index.html`. |
| `index.html is empty` or `the limit is 2097152 (2 MB)` | Keep the page between 1 byte and 2 MB. |
| `Uses fetch() ... but the manifest declares no network` | Bundle the data, or declare the origin under `data.network.allow`. |
| `inline event handler attributes` | Replace `onclick=` and similar with `addEventListener`. |
| `javascript: URLs`, `eval()`, `new Function()`, `<base>`, `meta refresh` | Remove them. The host CSP blocks them. |
| `Payments and ads are not allowed in v1` | Remove payment and ad SDKs and their domains. |
| `Unknown scope` or `Unknown bridge method` | Use a name from [Bridge Methods](/docs/mini-apps/bridge/bridge-methods). |
| `The page calls ... which needs scope ...` | Declare that scope in `bridge.scopes`. |
| `Scope "..." is not open yet` | Remove that scope from `bridge.scopes`. Only `actions.checkin` and `calendar.write` are open today, for every developer, and the server answers the code `scope_not_open`. |
| `Scopes ... need a verified developer` | Appears only for a scope that is open but sensitive. None is today; verification will matter when sensitive scopes open. |
| `Verify your email address first` or `Accept the current Developer Terms` | Finish your profile in the Studio. |

## Warnings

- The page uses a network API and you declared origins: check it only reaches those origins.
- The page uses `localStorage` or similar directly: served apps run sandboxed where DOM storage may not work. Use the bridge.
- You declared network origins: declared-network apps are not served yet.
- The page navigates away: off-origin navigation is handed to the system browser.
- New scopes since the live version: a full review is needed.
