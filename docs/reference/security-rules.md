---
title: Security Rules
tab: reference
group: Manifest And Checks
order: 3
pitch: The safety rails every mini app runs behind — CSP, network, storage, and the payment ban — and how to pass them.
---

Every mini app in Aksa runs behind the same safety rails, no matter who built it. Think of your app as a guest staying in one room of Aksa's house: you can furnish the room however you like, but you cannot knock through walls, listen at other doors, or invite strangers in through the window. The rules below exist so a person who installs one of your apps never has to wonder what it can touch — and so every app stays fast on an inexpensive phone.

| Rule | What it controls | Where it is enforced |
| --- | --- | --- |
| Content Security Policy (CSP) | What code, styles, and media your page may load | **App Checker** at upload and the host CSP at serve time |
| Network | Which servers your page may call | `data.network.allow` in `manifest.json`, human review, and CSP `connect-src` |
| Storage and cookies | Where your app keeps data | Sandbox: isolated per-app storage, zero Aksa cookies |
| Payments and ads | What your app may charge or advertise | Automatic checks reject payment and ad SDKs and their domains |

> [!NOTE] The Checks Are A Floor, Not A Ceiling
> **App Checker** flags violations before you submit, and the host enforces the same rules at runtime on every load. A bundle that dodges the checker but calls `eval()` at runtime still fails at runtime. Design for the runtime rule, and the checker becomes a formality. See [Automatic Checks](/docs/mini-apps/reference/automatic-checks).

## The Content Security Policy

Your app is a single `index.html` served from the isolated origin `https://apps.aksaspace.com/app/<id>`. The host serves every page under a strict CSP anchored on `default-src 'none'`, then opens exactly the narrow doors your app needs:

| You want to… | Why it is blocked | Do this instead |
| --- | --- | --- |
| Load a library from a CDN | No external scripts | Paste the library source into `index.html` (keep the whole app under 2 MB) |
| Load a remote image, font, or stylesheet | No external images or styles | Embed it as a `data:` URI, inline SVG, or inline CSS |
| Write `onclick="..."` | Inline `on*=` handlers are blocked | Wire events with `addEventListener` (example below) |
| Call `eval()` or `new Function()` | Dynamic code execution is blocked | Precompute values, or use `JSON.parse` instead of `eval` to read data |
| Use `javascript:` URLs, `<base>`, or meta refresh | All are blocked | Use normal in-page navigation; external links open the system browser |

```js
// Blocked by the host — inline event handler attribute:
<button onclick="count()">Tap</button>

// Allowed — wire the handler in your script instead:
<button id="tap">Tap</button>
<script>
  document.getElementById("tap").addEventListener("click", count);
</script>
```

> [!TIP] Inline Scripts Are Fine — Dynamic Code Is Not
> A single-file app has inline scripts, and that is expected. The host computes a hash for each inline script in your page and allows exactly those scripts. What the rules forbid is code that changes what runs: `eval`, `new Function`, `on*=` attributes, and anything fetched from another server at load time.

## Network Access

Your app has **no network access by default**. A page that calls `fetch` without a declaration fails the checks with `Uses fetch() ... but the manifest declares no network`. To reach a server, declare each origin in the manifest:

```json
{
  "manifestVersion": 1,
  "id": "prayer-times",
  "version": "1.0.0",
  "entry": "index.html",
  "ageRating": 0,
  "bridge": { "version": 1, "scopes": ["actions.checkin"] },
  "data": {
    "network": { "allow": ["https://api.example.com"] }
  }
}
```

| Declaration rule | Detail |
| --- | --- |
| Scheme | `https` only. `http://api.example.com` is rejected. |
| Shape | The origin only: `https://api.example.com`. No paths, ports, or query strings. |
| Review | Every declared origin is read by a human reviewer before your app is published. |
| Enforcement | The served page's CSP `connect-src` allows only the declared origins — nothing else answers. |

> [!WARNING] Declared-Network Apps Are Not Served Yet
> Declaring origins passes the checks today, but apps that use network access are not live-served yet. Build the declaration into your manifest so it is ready, and keep a bundled-data fallback so the app still works offline. See [Limits And Quotas](/docs/mini-apps/reference/limits-and-quotas) for payload limits.

## Storage And Cookies

Your app gets its own isolated storage on the person's device. No other mini app can read your keys, and your app receives no Aksa cookies or session tokens — there is no ambient sign-in to leak.

- Save state with the [Bridge storage methods](/docs/mini-apps/bridge/storage-and-context): `storage.set`, `storage.get`, and `storage.remove`.
- Direct `localStorage` draws a warning in **App Checker**, because served apps run sandboxed where DOM storage may be unavailable.
- Values are strings up to 65,536 characters, with about 256 KB total per app.

## Payments And Ads

There are no payments and no ads in v1. Payment and ad SDKs — and their domains — are rejected by the automatic checks, so a bundle that includes Midtrans, Xendit, Stripe, PayPal, AdMob, or AdSense cannot pass submission. The one way to earn inside a mini app is **Creator Stars**; see [Payments And Ads](/docs/mini-apps/policies/payments-and-ads) for the full policy.

> [!WARNING] Off-Platform Ask = Taking Payments
> Asking people to pay you outside Aksa — a "donate via transfer" line in your UI, or a link to an external checkout — counts as taking payments and is grounds for rejection or suspension under [Enforcement](/docs/mini-apps/policies/enforcement).

## How Each Rule Reaches You

| Rule | Automatic-check message starts with | Fix on |
| --- | --- | --- |
| Inline handlers | `inline event handler attributes` | [The Content Security Policy](#the-content-security-policy) |
| Dynamic code | `javascript: URLs`, `eval()`, `new Function()`, `<base>`, meta refresh | [The Content Security Policy](#the-content-security-policy) |
| Network | `Uses fetch() ... but the manifest declares no network` | [Network Access](#network-access) |
| Payments and ads | `Payments and ads are not allowed in v1` | [Payments And Ads](#payments-and-ads) |

> [!CHECKPOINT] Before You Submit
> - No `eval()`, `new Function()`, `on*=` attributes, `javascript:` URLs, `<base>`, or meta refresh anywhere in `index.html`.
> - Every script, style, image, and font lives inside the file — nothing loads from another origin.
> - `data.network` is `"none"` or an allow list of plain `https://host` origins you are willing to explain to a reviewer.
> - No payment or ad SDKs, domains, or off-platform payment prompts.
> - State is saved through `storage.set`, not `localStorage`.

## Related

- [Automatic Checks](/docs/mini-apps/reference/automatic-checks) — Every error and warning the submit checks can raise.
- [Manifest](/docs/mini-apps/reference/manifest) — The `data.network` field and the rest of `manifest.json`.
- [Error Codes](/docs/mini-apps/reference/error-codes) — What a blocked bridge call answers at runtime.
- [Payments And Ads](/docs/mini-apps/policies/payments-and-ads) — Why the ban exists and how Stars fit in.
- [Review And Publishing](/docs/mini-apps/guides/review-and-publishing) — What human reviewers look at after the checks pass.
