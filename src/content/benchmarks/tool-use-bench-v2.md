---
title: 'Structured Tool-Use Bench v2'
summary: 'Evaluates multi-step JSON tool calling under schema drift, ambiguous errors, and strict argument validation across 180 real-world developer tasks.'
category: 'Tool Use & Agents'
updatedDate: 2026-12-18
taskCount: 180
metricLabel: 'Pass@1 (%)'
externalUrl: 'https://github.com/adambarbato'
repoUrl: 'https://github.com/adambarbato'
featured: true
order: 1
models:
  - name: 'Frontier Pro (Nov 26)'
    provider: 'Hosted Frontier'
    score: 91.4
    latencySec: 6.4
    costPer1k: 14.2
    type: 'frontier'
  - name: 'Reasoning Large'
    provider: 'Hosted Frontier'
    score: 89.8
    latencySec: 9.2
    costPer1k: 18.5
    type: 'frontier'
  - name: 'Flash Workhorse'
    provider: 'Hosted Fast'
    score: 86.2
    latencySec: 2.3
    costPer1k: 2.1
    type: 'fast'
  - name: 'Mini Fast v2'
    provider: 'Hosted Fast'
    score: 81.7
    latencySec: 1.6
    costPer1k: 0.9
    type: 'fast'
  - name: 'Local 32B Q4_K_M'
    provider: 'Apple Silicon MLX'
    score: 78.5
    latencySec: 4.8
    costPer1k: 0.0
    type: 'local'
---

## Methodology

Every task runs inside a deterministic mock-tool sandbox with fixed tool responses and injected transient failures (HTTP 429, malformed partial output, missing optional fields). A task passes only if the final state matches the expected database assertions with zero schema violations.

### Key Takeaways

- **Error recovery separates top models:** Almost every model handles happy-path single-turn JSON calls above 94%; the spread happens on turn 3 after a simulated tool error.
- **Fast tier punches above its price:** `Flash Workhorse` reaches 94% of the top frontier score at ~15% of the cost and nearly 3x lower latency.
- **Local 32B models are viable for structured workflows** once you enforce grammar-constrained decoding.
