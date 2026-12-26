---
title: "Inkthread"
tagline: "Review rich Markdown proposals locally or on GitHub Enterprise Server—annotate rendered figures, edit prose inline, and sync threads back to PRs."
status: "Released"
statusColor: "green"
year: "2026"
stack: ["TypeScript", "Bun", "Markdown", "GitHub"]
featured: true
order: 1
repoUrl: "https://github.com/adambarbato/inkthread"
---

**Write Markdown. Review the rendered proposal. Keep the conversation on GitHub.**

Inkthread bridges agent-written architecture proposals and human review. Instead of squinting at raw Markdown diffs, you open the rendered document in your browser (in light or dark mode), circle parts of a diagram that need work, edit prose inline, and send structured feedback with exact quotes and locations back to your agent—or share a link so teammates can review directly into the original GitHub pull request under their own names.

## Try It Locally

With [Bun](https://bun.sh) installed, launch an interactive demo or open a local Markdown proposal:

```bash
bunx inkthread --demo
bunx inkthread ./docs/proposal.md
```

## Highlights

- **Local-first review:** Keep draft annotations on your machine and export structured feedback for your coding agent's next revision.
- **Rendered figure annotations:** Comment directly on diagrams and visual sections instead of raw source line numbers.
- **GitHub & GitHub Enterprise Server:** Sync reviewer comments straight into pull request threads using standard GitHub accounts.
