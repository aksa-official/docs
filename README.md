# Aksa Developer Documentation

Official documentation source for [Aksa Mini-Apps](https://aksaspace.com/docs/mini-apps) and the Aksa Developer Platform. Content in this repository powers the live documentation site at `aksaspace.com/docs/mini-apps`.

## Live Links

- **Documentation:** https://aksaspace.com/docs/mini-apps
- **Developer Studio:** https://aksaspace.com/developers/apps
- **LLM Index (`llms.txt`):** https://aksaspace.com/docs/mini-apps/llms.txt
- **MCP Endpoint:** https://aksaspace.com/api/mcp

## Repository Layout

```text
.
├── docs.json                  # Canonical manifest (tabs, groups, ordered files[])
├── DEVELOPER_GUIDE.md         # Consolidated single-file developer guide
├── docs/
│   ├── guides/                # Getting started, concepts, publishing, and client guides
│   ├── ai-agents/             # AI agent integration and workflow docs
│   ├── bridge/                # Mini-app bridge SDK methods and events
│   ├── reference/             # API, manifest, and MCP tool reference
│   ├── examples/              # End-to-end sample patterns
│   ├── monetization/          # Payments and monetization guides
│   └── policies/              # Developer terms and platform policies
├── CONTRIBUTING.md            # Contribution guidelines and style rules
└── .github/                   # Issue and pull request templates
```

`aksaspace.com/docs/mini-apps` loads directly from `docs.json` and the categorized Markdown files under `docs/`.

## Contributing

Found a typo, broken link, outdated example, or missing detail? Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Reporting Issues

To report documentation bugs or request new guides, open an issue using the [Documentation Issue template](.github/ISSUE_TEMPLATE/docs-issue.md).
