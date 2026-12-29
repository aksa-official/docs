---
title: Automatic Checks
tab: reference
group: Manifest And Checks
order: 2
pitch: Every error and warning the submit checks can raise, and how to fix it.
---

Every Mini App bundle passes through automated validation in **App Checker**, during **Submit App**, and again on the server. Think of it as a pre-flight safety check: any **error** blocks submission immediately until fixed, while **warnings** allow submission and are surfaced to human reviewers during review.

> [!NOTE] Run Checks Before Submitting
> Use the `check_mini_app` MCP tool or **App Checker** in Developer Studio to catch manifest and CSP issues locally before creating a submission version. See [Local Testing](/docs/mini-apps/guides/local-testing).

### Example MCP Validation Call

Request:

```json
{
  "jsonrpc": "2.0",
  "id": 42,
  "method": "tools/call",
  "params": {
    "name": "check_mini_app",
    "arguments": {
      "appId": "app_daily_steps"
    }
  }
}
```

Response (`jsonrpc: "2.0"` envelope):

```json
{
  "jsonrpc": "2.0",
  "id": 42,
  "result": {
    "ok": false,
    "errors": [
      "Scope \"location.foreground\" is not open yet"
    ],
    "warnings": [
      "The page uses localStorage directly; use the bridge storage methods instead."
    ]
  }
}
```

## Severity Levels

| Level | Blocks Submission? | What It Means |
|---|---|---|
| **Error** | Yes | Violates a required manifest, size, CSP, scope, or policy rule. Fix before submitting. |
| **Warning** | No | Allowed to submit, but surfaced to human reviewers for extra context. |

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

| Warning | Why it appears |
|---|---|
| Network API used with declared origins | Confirms the page only calls the origins listed in `data.network.allow`. |
| Direct `localStorage` usage | Served apps run sandboxed where DOM storage may be unavailable. Prefer [Bridge Storage](/docs/mini-apps/bridge/storage-and-context). |
| Declared network origins present | Declared-network apps are not served yet. |
| Off-origin navigation | External links open in the system browser instead of the Mini App WebView. |
| New scopes since the live version | Triggers a full human review before publishing. |

> [!TIP] Fix Errors Top To Bottom
> Manifest errors (like `manifest.id` or `manifest.ageRating`) are checked first and can hide downstream warnings until resolved. Re-run `check_mini_app` after each fix until `errors` is empty.

> [!CHECKPOINT] Pre-Submission Checkpoint
> - `check_mini_app` returns `"ok": true` with an empty `errors` array.
> - Every declared scope in `bridge.scopes` is open today (`actions.checkin` or `calendar.write`).
> - No inline event handlers, external scripts, or `eval()` calls remain in `index.html`.

See also [Error Codes](/docs/mini-apps/reference/error-codes), [Limits And Quotas](/docs/mini-apps/reference/limits-and-quotas), and [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes).
