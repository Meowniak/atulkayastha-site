# Technical Journal Entries (Markdown)

Drop published `.md` files directly into this folder (`src/content/journal/`). The site automatically loads every non-draft Markdown file at build time using Vite's `import.meta.glob` without needing a backend server.

## Required Frontmatter Format

```markdown
---
title: "Understanding VXLAN MTU Overhead in Multi-Node OpenStack"
date: "2026-12-05"
category: "OpenStack"
summary: "Field notes on diagnosing packet fragmentation across overlay interfaces."
draft: false
---

Write your technical note here in standard Markdown.
```

## Valid Categories

- `Linux`
- `OpenStack`
- `Kubernetes`
- `Networking`
- `Cloud Infrastructure`
- `Automation`
- `Observability`
- `Experiments`
- `Personal Notes`
