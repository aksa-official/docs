---
title: Security Rules
tab: reference
group: Manifest And Checks
order: 3
pitch: The CSP, network and storage rules the host enforces on every app.
---

- Strict CSP: `default-src 'none'`, inline scripts allowed only by hash, no `eval`, no inline `on*=` handlers, no
  external scripts, styles or images.
- No network by default. To use it, declare each origin in `data.network.allow`. It is reviewed, and the CSP
  `connect-src` allows only those origins.
- Your app gets no Aksa cookies and has its own storage.
- No payments and no ads in v1. Payment and ad SDKs and domains are rejected by the automatic checks.
