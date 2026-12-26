---
title: 'Code Refactoring Faithfulness'
summary: 'Measures multi-file refactoring accuracy, AST preservation, and full test-suite pass rates across TypeScript and Python repositories.'
category: 'Coding & Diffs'
updatedDate: 2026-11-26
taskCount: 120
metricLabel: 'Pass@1 (%)'
externalUrl: 'https://github.com/adambarbato'
repoUrl: 'https://github.com/adambarbato'
featured: true
order: 2
models:
  - name: 'Frontier Pro (Nov 26)'
    provider: 'Hosted Frontier'
    score: 88.9
    latencySec: 11.2
    costPer1k: 21.0
    type: 'frontier'
  - name: 'Reasoning Large'
    provider: 'Hosted Frontier'
    score: 87.3
    latencySec: 14.8
    costPer1k: 24.4
    type: 'frontier'
  - name: 'Flash Workhorse'
    provider: 'Hosted Fast'
    score: 82.1
    latencySec: 4.1
    costPer1k: 3.4
    type: 'fast'
  - name: 'Local 32B Q4_K_M'
    provider: 'Apple Silicon MLX'
    score: 74.0
    latencySec: 8.6
    costPer1k: 0.0
    type: 'local'
---

## Methodology

Tasks are drawn from real open-source refactoring commits (extracting shared utilities, migrating deprecated APIs, tightening TypeScript strictness). Models receive the repo snapshot and target specification, then are graded by running the original + hidden regression test suites.

### Failure Breakdown

1. **Silent behavior changes** (42% of failures): Code compiles cleanly but subtly changes edge-case null handling.
2. **Incomplete call-site updates** (34%): Missed dynamic imports or re-exports in sibling modules.
3. **Unnecessary churn** (24%): Reformatting unrelated code outside the requested diff scope.
