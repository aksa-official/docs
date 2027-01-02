---
title: User Identity And Email
tab: reference
group: Runtime
order: 22
pitch: How user ids stay pseudonymous, how email consent works, and what you owe people under UU PDP.
---

When someone opens your app, Aksa does not hand over their account or their email address. Your app gets a **nickname that only exists inside your app** — like a seat number printed for one cinema: the same person has a different seat number in every cinema, and the ticket office never hands out their home address. Email is separate, opt-in, and only for verified developers. This page explains both, plus the data-protection duties that come with them.

## The Per-App Pseudonymous Id

`context.get().userId` is a stable pseudonym that your app can use as a storage key or a leaderboard name. It is computed as `HMAC(appId + Aksa uid)` with Aksa's secret, so only Aksa can compute it and only Aksa can link two of your ids to the same person.

| Question | Answer |
| --- | --- |
| Stable for your app? | Yes — the same person always gets the same id in your app. |
| Same id in other apps? | No. It means nothing in any other app, and no other app can derive it. |
| Reversible to a real account? | No, not by you. Only Aksa holds the secret that links ids to accounts. |
| Available today? | The field exists, but it is `null` until the `profile.basic` scope is granted — and that scope is not open to developer apps yet, so today it is always `null`. That is normal, not an error. |

### JSON-RPC Example: `context.get`

```json
// Request
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "context.get",
  "params": {}
}

// Response (profile.basic closed: userId is null)
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "v": 1,
    "appId": "water-intake",
    "userId": null,
    "actionId": "act_water_8_glasses",
    "roomId": "room_morning_habits"
  }
}
```

Design your app to work entirely without `userId`: treat `null` as the everyday case, and key saved state on `storage.*` instead. When `profile.basic` opens, the same code starts receiving a real id with no changes. See [context.get](/docs/mini-apps/bridge/context-get).

## Email Access, Step By Step

Email is available only through `profile.getEmail`, which needs the `profile.email` scope and a **verified** developer. The scope is **not open yet** — it opens soon, and the rules below are what will apply when it does.

| Step | What happens | Where you see it |
| --- | --- | --- |
| 1. Ask | The person taps an email feature in your app and the host shows a consent sheet. | The sheet names **your app**; it does not name the developer yet — that is planned before the scope opens. |
| 2. Grant | If the person agrees, `profile.getEmail` returns their address. | Your dashboard now lists the email for that user. |
| 3. Use | You use the email for the purpose your listing states. | Every grant is logged on the server. |
| 4. Revoke | The person removes your app under **Settings > Connected Apps > Remove**. | The consent record is deleted at once, the email leaves your dashboard, and every revoke is logged. |

### JSON-RPC Example: `profile.getEmail`

```json
// Request
{
  "jsonrpc": "2.0",
  "id": 15,
  "method": "profile.getEmail",
  "params": {}
}

// Response (consented)
{
  "jsonrpc": "2.0",
  "id": 15,
  "result": {
    "email": "amina@example.com"
  }
}

// Response (consent given, but developer verification lapsed)
{
  "jsonrpc": "2.0",
  "id": 16,
  "result": {
    "email": null,
    "reason": "developer-not-verified"
  }
}

// Error envelope (scope closed today)
{
  "jsonrpc": "2.0",
  "id": 17,
  "error": {
    "code": 4200,
    "message": "Scope profile.email is not open to developer apps"
  }
}
```

> [!WARNING] Not Open Yet
> Declaring `profile.email` in `manifest.json` fails submission with `scope_not_open` (HTTP `422`), and on-device calls answer `4200` today. Keep any email feature hidden until the scope opens; a visible email prompt that always fails reads as a broken app. See [profile.getEmail](/docs/mini-apps/bridge/profile-getemail) and [Error Codes](/docs/mini-apps/reference/error-codes).

> [!TIP] Build The Core Without Email
> Treat email as a garnish — receipts, digests, optional follow-ups — never as the login that gates your app. An app that works fully without an email keeps working when consent is declined, revoked, or withheld because verification lapsed.

## Your Duties Under UU PDP (Law No. 27 of 2022)

An email — and anything your app stores about a person — is personal data under Indonesia's Personal Data Protection law. When you receive it, you are responsible for it as a data controller for your own use.

| Duty | What it means in practice |
| --- | --- |
| Purpose limitation | Use the email only for the purpose shown in your listing. Ask for nothing you do not need. |
| Security | Keep it secure. Never sell or share it. |
| Deletion | Delete it when the person asks, or when they revoke consent. |
| Breach notice | Tell Aksa right away about any leak. Under UU PDP the people affected — and the authority — must be told in writing within 3 x 24 hours. |
| Sensitive data | Health, location, and profile scopes are sensitive and are granted only to verified developers. |

> [!WARNING] The 3 x 24 Hour Clock Starts At Discovery
> If you suspect an email or other personal data from your app has leaked, message Aksa immediately — do not wait until you have finished investigating. The law's 3 x 24 hour written-notification window runs from when the failure becomes known, and Aksa needs that time to notify on its side too.

> [!NOTE] Revocation Is Instant
> There is no grace period on revoke. The moment the person removes your app, the consent record is gone and the email must leave every list, export, and dashboard view you keep. Plan your storage so a user's email is one clean deletion, not a value scattered across rows.

## Related

- [context.get](/docs/mini-apps/bridge/context-get) — Where the per-app id reaches your page.
- [profile.getEmail](/docs/mini-apps/bridge/profile-getemail) — The method behind email access, with its error handling.
- [Permissions And Scopes](/docs/mini-apps/bridge/permissions-and-scopes) — The authoritative scope table and consent behaviour.
- [Privacy And Personal Data](/docs/mini-apps/policies/privacy-and-personal-data) — Platform-side data handling.
- [Developer Terms](/docs/mini-apps/policies/developer-terms) — The agreement your data handling must honour.
