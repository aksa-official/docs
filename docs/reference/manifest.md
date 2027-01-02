---
title: Manifest
tab: reference
group: Manifest And Checks
order: 1
pitch: Every field of manifest.json and the rules the automatic checks enforce.
---

```json
{
  "manifestVersion": 1,
  "id": "my-app",
  "name": "My App",
  "version": "1.0.0",
  "author": "Your Name",
  "description": "At least 10 characters about what it does.",
  "category": "mind",
  "entry": "index.html",
  "icon": "icon.svg",
  "ageRating": 4,
  "url": "https://apps.aksaspace.com/app/my-app",
  "bridge": { "version": 1, "scopes": ["actions.checkin"] },
  "action": { "title": "Do my thing", "minMinutes": 5, "proof": "mini_app" },
  "data": { "network": "none" }
}
```

Field rules (checked by the automatic checks, see `checkMiniAppSubmission`; validate them locally first — see [Validate Your Manifest Locally](#validate-your-manifest-locally)):

| Field | Required | Rule |
|---|---|---|
| `manifestVersion` | Yes | The number `1`. |
| `id` | Yes | 2 to 48 lowercase letters, digits and dashes, starting with a letter or digit. It is the app's address and cannot change. |
| `name` | Yes | 1 to 30 characters. |
| `author` | Yes | 1 to 60 characters. |
| `description` | Yes | 10 to 300 characters. |
| `version` | Yes | Three numbers like `1.0.0`. Each submission needs a new version. |
| `category` | Yes | One of `faith`, `health`, `productivity`, `learning`, `mind`, `finance`, `social`, `other`. |
| `entry` | Yes | Exactly `index.html`: one file, 2 MB at most. |
| `ageRating` | To submit | A whole number from 0 to 99. A version without a rating is rejected and is never served. |
| `bridge.version` | Yes | The number `1`. |
| `bridge.scopes` | Yes | A list of known scopes, no duplicates. It may be empty. |
| `bridge.methods` | No | The methods your page calls. Each must exist, and each scoped method needs its scope in `bridge.scopes`. |
| `action.title` | If `action` is set | 1 to 60 characters. |
| `action.minMinutes` | If `action` is set | A whole number from 1 to 180. |
| `action.roomName`, `action.proof` | No | Free text, not checked. |
| `data.network` | No | `"none"`, or `{ "allow": ["https://api.example.com"] }` with `https` origins only. Each origin is reviewed. |
| `data.bundled` | No | A list of what you embed. Not checked. |
| `icon`, `url` | No | Optional metadata in `manifest.json`. Your logo is uploaded in Developer Studio (a square PNG, JPEG or WebP, at least 256×256 px; Aksa shrinks it to fit). A new app cannot be submitted without one. |

Common mistakes:

- Calling a method the manifest does not list, or listing a method whose scope you did not declare.
- Reusing a version number. A rejected version is final: fix it and submit the next number.
- Forgetting `ageRating`. It is optional in a draft and required to submit.
- Declaring a network origin with `http` or a path. Only `https://host` is accepted.

## Validate Your Manifest Locally

You do not have to upload a bundle to find out that a field is wrong. The rules in the table above are published twice as code: a JSON Schema for your editor and a zero-dependency validator script for your terminal and CI. Both mirror the table. The server-side `checkMiniAppSubmission` remains the source of truth: these tools check the published field rules, and a submission can still be rejected by checks they do not cover, such as bundle size, CSP, and whether a scope is open.

### The JSON Schema

[manifest.schema.json](https://github.com/aksa-official/docs/blob/main/docs/reference/manifest.schema.json) is a JSON Schema (draft 2020-12) for `manifest.json`, kept next to this page in the repository. Point your editor or IDE at it for autocomplete and inline errors while you edit the manifest.

The schema is a little kinder than the server on purpose: a draft may omit `ageRating`, and fields the table does not list pass untouched. A submission without `ageRating` is rejected, which is why the validator below treats it as required.

### The Validator

Save this as `validate-manifest.js` next to your `manifest.json`. It is plain Node — nothing to install — and it prints one line per problem:

```js
// validate-manifest.js -- check manifest.json before you submit.
// Zero dependencies: run it with `node validate-manifest.js manifest.json`.
// It mirrors the field rules in the Manifest reference docs. The server-side
// checkMiniAppSubmission remains the source of truth.

const fs = require("fs");

const CATEGORIES = [
  "faith", "health", "productivity", "learning",
  "mind", "finance", "social", "other",
];

const SCOPES = [
  "actions.checkin", "calendar.write", "profile.basic", "profile.email",
  "camera", "photos.pick", "location.foreground", "contacts.pick",
  "notifications", "health.read",
];

const METHODS = [
  "bridge.version", "context.get", "permissions.request", "ui.close",
  "report.open", "storage.get", "storage.set", "storage.remove",
  "share.open", "clipboard.write", "actions.checkIn", "stars.spend",
  "profile.get", "identity.claim", "profile.getEmail", "camera.takePhoto",
  "photos.pick", "location.getCurrent", "contacts.pick",
  "notifications.status", "notifications.subscribe", "health.read",
  "calendar.addEvent",
];

// Scoped methods and the scope each one needs; the rest need no scope.
const METHOD_SCOPES = {
  "actions.checkIn": "actions.checkin",
  "calendar.addEvent": "calendar.write",
  "profile.get": "profile.basic",
  "identity.claim": "profile.basic",
  "profile.getEmail": "profile.email",
  "camera.takePhoto": "camera",
  "photos.pick": "photos.pick",
  "location.getCurrent": "location.foreground",
  "contacts.pick": "contacts.pick",
  "notifications.status": "notifications",
  "notifications.subscribe": "notifications",
  "health.read": "health.read",
};

const problems = [];
const bad = (field, message) => problems.push(field + ": " + message);
const isInt = (v) => typeof v === "number" && Number.isInteger(v);
const isObj = (v) => typeof v === "object" && v !== null && !Array.isArray(v);

function checkLength(field, value, min, max) {
  if (typeof value !== "string") {
    bad(field, "must be a string");
  } else if (value.length < min || value.length > max) {
    bad(field, "must be " + min + " to " + max + " characters, got " + value.length);
  }
}

const file = process.argv[2];
if (!file) {
  console.error("Usage: node validate-manifest.js manifest.json");
  process.exit(2);
}

let manifest;
try {
  manifest = JSON.parse(fs.readFileSync(file, "utf8"));
} catch (err) {
  console.error(file + ": not readable JSON (" + err.message + ")");
  process.exit(1);
}

if (!isObj(manifest)) {
  console.error(file + ": the manifest must be a JSON object");
  process.exit(1);
}

if (manifest.manifestVersion !== 1) bad("manifestVersion", "must be the number 1");

if (typeof manifest.id !== "string") {
  bad("id", "must be a string");
} else if (!/^[a-z0-9][a-z0-9-]{1,47}$/.test(manifest.id)) {
  bad("id", "must be 2-48 lowercase letters, digits and dashes, starting with a letter or digit");
}

checkLength("name", manifest.name, 1, 30);
checkLength("author", manifest.author, 1, 60);
checkLength("description", manifest.description, 10, 300);

if (typeof manifest.version !== "string" || !/^[0-9]+\.[0-9]+\.[0-9]+$/.test(manifest.version)) {
  bad("version", 'must be three numbers like "1.0.0"');
}

if (!CATEGORIES.includes(manifest.category)) {
  bad("category", "must be one of " + CATEGORIES.join(", "));
}

if (manifest.entry !== "index.html") {
  bad("entry", 'must be exactly "index.html"');
}

if (manifest.ageRating === undefined) {
  bad("ageRating", "required to submit: a version without a rating is rejected and is never served");
} else if (!isInt(manifest.ageRating) || manifest.ageRating < 0 || manifest.ageRating > 99) {
  bad("ageRating", "must be a whole number from 0 to 99");
}

const bridge = manifest.bridge;
if (!isObj(bridge)) {
  bad("bridge", "must be an object with version and scopes");
} else {
  if (bridge.version !== 1) bad("bridge.version", "must be the number 1");

  let scopesOk = false;
  if (!Array.isArray(bridge.scopes)) {
    bad("bridge.scopes", "must be a list of scopes (it may be empty)");
  } else {
    scopesOk = true;
    bridge.scopes.forEach((scope, i) => {
      if (!SCOPES.includes(scope)) {
        bad("bridge.scopes[" + i + "]", "unknown scope " + JSON.stringify(scope));
      }
    });
    const dupe = bridge.scopes.find((s, i) => bridge.scopes.indexOf(s) !== i);
    if (dupe !== undefined) bad("bridge.scopes", "duplicate scope " + JSON.stringify(dupe));
  }

  if (bridge.methods !== undefined) {
    if (!Array.isArray(bridge.methods)) {
      bad("bridge.methods", "must be a list of method names");
    } else {
      bridge.methods.forEach((method, i) => {
        if (typeof method !== "string" || !METHODS.includes(method)) {
          bad("bridge.methods[" + i + "]", "unknown method " + JSON.stringify(method));
        } else if (METHOD_SCOPES[method] && scopesOk && !bridge.scopes.includes(METHOD_SCOPES[method])) {
          bad(
            "bridge.methods[" + i + "]",
            JSON.stringify(method) + " needs scope \"" + METHOD_SCOPES[method] + "\" in bridge.scopes"
          );
        }
      });
    }
  }
}

const action = manifest.action;
if (action !== undefined) {
  if (!isObj(action)) {
    bad("action", "must be an object with title and minMinutes");
  } else {
    checkLength("action.title", action.title, 1, 60);
    if (!isInt(action.minMinutes) || action.minMinutes < 1 || action.minMinutes > 180) {
      bad("action.minMinutes", "must be a whole number from 1 to 180");
    }
  }
}

const data = manifest.data;
if (data !== undefined) {
  if (!isObj(data)) {
    bad("data", "must be an object");
  } else if (data.network !== undefined && data.network !== "none") {
    const allow = isObj(data.network) ? data.network.allow : undefined;
    if (!Array.isArray(allow)) {
      bad("data.network", 'must be "none" or an object with an "allow" list');
    } else {
      allow.forEach((origin, i) => {
        if (typeof origin !== "string" || !/^https:\/\/[A-Za-z0-9.-]+$/.test(origin)) {
          bad(
            "data.network.allow[" + i + "]",
            JSON.stringify(origin) + " must be an https origin like \"https://api.example.com\" (no http, no path)"
          );
        }
      });
    }
  }
}

if (problems.length > 0) {
  console.error(problems.length + " problem(s) in " + file + ":");
  for (const problem of problems) console.error("  " + problem);
  process.exit(1);
}

console.log("OK: " + file + " passes the manifest field rules.");
```

Run it against your manifest:

```text
node validate-manifest.js manifest.json
```

A clean manifest prints a single `OK` line and exits 0. Any problem prints one line per issue and the command exits 1:

```text
2 problem(s) in manifest.json:
  ageRating: required to submit: a version without a rating is rejected and is never served
  data.network.allow[0]: "http://api.example.com" must be an https origin like "https://api.example.com" (no http, no path)
```

That exit code is all a CI job needs, so the same one-liner is your CI usage:

```yaml
- run: node validate-manifest.js manifest.json
```

See also [Automatic Checks](/docs/mini-apps/reference/automatic-checks) for every error and warning the submit checks can raise.
