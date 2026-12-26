---
title: 'Prompt Versioning Checklist'
description: 'How to treat system prompts and tool schemas like production code.'
section: 'ML & AI'
order: 2
updatedDate: 2026-11-12
status: 'seedling'
---

## Why Version Prompts Explicitly

Unversioned prompt edits are the easiest way to introduce silent regressions across agent pipelines.

1. Keep prompts in plain Markdown or Jinja files inside Git, never buried in database strings.
2. Hash the rendered system prompt + tool JSON schema into every trace log.
3. Require at least a small smoke-eval pass in CI whenever a system prompt changes.
