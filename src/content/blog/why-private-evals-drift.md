---
title: 'Why Private Evals Drift Over Time'
description: 'Practical lessons from maintaining personal ML benchmarks across silent provider updates, rubric edits, and prompt refactoring.'
pubDate: 2026-12-04
tags: ['Benchmarks', 'ML', 'Engineering']
interactive: false
---

Public leaderboards tell you how models look on launch day. Private evals tell you whether a model actually works on *your* messy tasks—until six months later when your own benchmark quietly stops meaning what you think it means.

## Three Ways Benchmarks Silently Decay

### 1. Floating Model Aliases
Pointing an eval script at an unpinned alias (`model-latest`) makes longitudinal charts impossible to trust. Always record the exact dated snapshot string and API response metadata in your run ledger.

### 2. Rubric Creep
When you spot an unfair failure and tweak a regex or LLM-as-a-judge prompt, historical runs become apples-to-oranges unless you store raw completions and **re-grade the full archive** against the new rubric.

> Save every raw prompt, tool trace, and completion as immutable JSONL. Compute is cheap compared to re-running 180 tasks across 8 models.

### 3. Saturation at the Ceiling
Once frontier models cluster above 92% on a suite, noise dominates signal. Instead of discarding the old benchmark, freeze it as a fast regression gate and spin up a `v2` suite focused on the failure modes that still trip up real workflows.

## A Minimal Run Manifest

```json
{
  "suite": "tool-use-bench-v2",
  "suite_sha": "9f21c0a",
  "model_id": "provider/model-2026-11-01",
  "temperature": 0.0,
  "grader_version": "rubric-v1.4"
}
```

Keeping manifests boring and versioned lets you spend your energy studying model behavior rather than debugging your own spreadsheets.
