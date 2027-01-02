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

Field rules (checked by the automatic checks, see `checkMiniAppSubmission`):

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
