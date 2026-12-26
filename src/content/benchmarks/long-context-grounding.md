---
title: 'Long-Context Citation Grounding'
summary: 'Tests whether models accurately cite exact file paths and line numbers across 64k–128k token technical documentation bundles without hallucinating quotes.'
category: 'Retrieval & Grounding'
updatedDate: 2026-10-30
taskCount: 95
metricLabel: 'Exact Citation (%)'
externalUrl: 'https://github.com/adambarbato'
repoUrl: 'https://github.com/adambarbato'
featured: false
order: 3
models:
  - name: 'Frontier Pro (Nov 26)'
    provider: 'Hosted Frontier'
    score: 93.7
    latencySec: 8.9
    costPer1k: 16.8
    type: 'frontier'
  - name: 'Flash Workhorse'
    provider: 'Hosted Fast'
    score: 88.4
    latencySec: 3.2
    costPer1k: 2.7
    type: 'fast'
  - name: 'Reasoning Large'
    provider: 'Hosted Frontier'
    score: 86.1
    latencySec: 12.1
    costPer1k: 19.2
    type: 'frontier'
  - name: 'Local 32B Q4_K_M'
    provider: 'Apple Silicon MLX'
    score: 69.5
    latencySec: 11.4
    costPer1k: 0.0
    type: 'local'
---

## Methodology

Each prompt bundles 40–60 technical design docs (~90k tokens total) with subtle contradictions across dated versions. Answers must cite the exact document ID and quote verbatim without fabricating nonexistent sections.
