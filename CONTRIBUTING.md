# Contributing to Aksa Developer Documentation

Thank you for helping improve the Aksa Developer Documentation! Before submitting a pull request, please review the conventions below.

## Page Frontmatter

Every Markdown page under `docs/` starts with YAML frontmatter:

```yaml
---
title: Page Title
tab: Guides
group: Getting Started
order: 1
pitch: One-sentence summary shown in cards and navigation.
slug: optional-custom-slug
---
```

- **`title`**: Short, clear title in Title Case.
- **`tab`**: Top-level documentation tab matching `docs.json`.
- **`group`**: Sidebar section group within the tab.
- **`order`**: Numeric sort order within the group.
- **`pitch`**: Brief description of what the reader will learn.
- **`slug`** *(optional)*: Custom URL slug override in lowercase kebab-case when the route slug differs from `title`.

## Callout Syntax

Use GitHub-style alert callouts for notes, warnings, and checkpoints:

```markdown
> [!NOTE]
> Helpful context or implementation detail.

> [!WARNING]
> Important caveat, breaking change, or security consideration.

> [!CHECKPOINT]
> Verification step to confirm before continuing.
```

## Internal Links & Slugs

- File paths follow `docs/<category>/<slug>.md` using lowercase kebab-case slugs.
- Every page added, renamed, or removed must match an entry in `docs.json` under `files[]`.
- Internal documentation links should point to canonical `/docs/mini-apps/<category>/<slug>` routes.

## Content Standards

- **No drafts or counsel placeholders.** Do not commit draft banners, "not settled yet" notes, or open items for legal/counsel review. Published pages must represent finalized, accurate guidance.
- **No secrets or internal files.** Never include tokens, API keys, credentials, screenshots, `STRATEGY.md`, or raw `.html` exports.
- **Keep code examples accurate.** Test snippets and keep payloads aligned with the current bridge, manifest, and MCP schemas.

## Pull Request Checklist

- [ ] Frontmatter (`title`, `tab`, `group`, `order`, `pitch`) is complete and valid.
- [ ] `docs.json` is valid JSON and every entry in `files[]` exists on disk.
- [ ] Internal links resolve to existing `/docs/mini-apps/...` routes.
- [ ] No secrets, tokens, internal files, or draft/counsel placeholder text.
- [ ] Changes are focused on a single documentation topic.
