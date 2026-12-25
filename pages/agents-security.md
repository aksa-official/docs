---
title: Agent Security
tab: reference
group: AI Agents
order: 50
pitch: How to store, rotate, and revoke Aksa agent credentials without leaking them.
---

An Aksa MCP credential can read your profile, change Actions, publish posts, and send reports as you. Treat it like a password.

## Personal Access Keys

- Generate keys only in the Aksa app: **Settings › Account › Agent Keys**.
- Copy the raw `aksa_pat_...` value once. Aksa will not show it again.
- Keep at most 10 active keys. Revoke unused keys so a leak has a smaller blast radius.
- Give each client its own key. If Cursor leaks, you can revoke that key without disconnecting Claude Code.
- Store keys in the client’s secret storage or in a user config file with restricted permissions. Never commit a key, paste it into a chat, or put it in a screenshot, issue, or log.

## Rotation

1. Generate a new key.
2. Update the client to the new key.
3. Confirm `get_me` still works.
4. Revoke the old key.

Rotate when a laptop is lost, a config file was shared, a key appeared in a log, or you no longer trust a client.

## Lost Or Leaked Keys

Revoke the key immediately in **Settings › Account › Agent Keys**. Agents using it stop working at once. Then generate a replacement. Revoking a key does not delete Actions or posts the agent already created.

## OAuth Sessions

OAuth clients keep their own tokens after you sign in. Disconnect the connector in ChatGPT, Claude, or Grok Bot when you stop using it. If a device is lost, disconnect those sessions and revoke any Personal Access Keys that lived on it.

## What Agents Can See And Change

A connected agent can:

- Read your display name, handle, photo URL, bio, and streak (`get_me`).
- List your standalone Actions and recent posts.
- Create Actions, check in, complete text or confirm Actions, publish posts, and send problem reports.

A connected agent cannot complete photo, timer, or GPS proof Actions. Those stay in the Aksa mobile app.

## Reports And Posts

`create_post` publishes as you. `report_problem` sends text to the Aksa team. Ask the agent to show you the text before it sends either one. Do not include secrets, other people’s personal data, or a Personal Access Key in a report.

## Privacy

MCP calls are tied to your Aksa account. Aksa stores a hash of each Personal Access Key, not the raw value. Last-used time is updated when a key is accepted. See also [Privacy And Personal Data](/docs/mini-apps/policies/privacy-and-personal-data) for how Aksa treats personal data in mini apps; agent access is a separate grant you control from Agent Keys.
