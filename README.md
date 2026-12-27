# Aksa Developer Documentation

This repo contains the official Aksa for Developers documentation, which can be viewed online [HERE](https://aksaspace.com/docs/mini-apps). Before submitting pull requests, please remember to _fully_ read the [Contributing](CONTRIBUTING.md) guidelines.

## We welcome your contributions!

* **Issue tracker:** [Aksa Docs & API bugs](https://github.com/aksa-official/docs/issues)
* **Discussions:** [Aksa feature and improvement requests](https://github.com/aksa-official/docs/discussions)
* **Pull Requests:** See [CONTRIBUTING.md](https://github.com/aksa-official/docs/blob/main/CONTRIBUTING.md) for types of changes accepted and specific markdown syntax used in the documentation.

## Live Links & Endpoints

- **Documentation:** https://aksaspace.com/docs/mini-apps
- **Developer Studio:** https://aksaspace.com/developers/apps
- **LLM Index:** https://aksaspace.com/docs/mini-apps/llms.txt
- **Full LLM Context:** https://aksaspace.com/docs/mini-apps/llms-full.txt
- **Remote MCP Server:** https://aksaspace.com/api/mcp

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
├── CODE_OF_CONDUCT.md         # Contributor Covenant Code of Conduct
├── SECURITY.md                # Security policy and vulnerability reporting
├── LICENSE                    # CC BY-SA 4.0 license for documentation
├── LICENSE-CODE               # MIT license for code samples
└── .github/                   # Workflows, issue templates, and PR template
```

`aksaspace.com/docs/mini-apps` loads directly from `docs.json` and the categorized Markdown files under `docs/`.

## Local Validation

Before opening a pull request, validate `docs.json`, frontmatter fields, and draft markers locally with Node.js:

```sh
node scripts/validate-docs.mjs
```

## Need Some Help?

- Manage your apps and credentials in [Developer Studio](https://aksaspace.com/developers/apps).
- Connect an AI agent from the Aksa mobile app via **Settings -> Connect Your Agent**.
- Ask questions, share feedback, or propose improvements in [GitHub Discussions](https://github.com/aksa-official/docs/discussions) or report bugs in [GitHub Issues](https://github.com/aksa-official/docs/issues).

## License

This repository is dual-licensed:

- **Documentation:** Licensed under the [Creative Commons Attribution-ShareAlike 4.0 International License](LICENSE) (CC BY-SA 4.0).
- **Code Samples:** Licensed under the [MIT License](LICENSE-CODE).

Aksa trademarks, logos, and brand assets are not covered by these licenses. See the [Aksa Developer Terms](https://aksaspace.com/docs/mini-apps/policies/developer-terms) for trademark and brand usage guidelines.
