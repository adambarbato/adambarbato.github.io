---
title: 'Reproducible Eval Harnesses'
description: 'Checklist for pinning model snapshots, recording raw trajectories, and keeping grading deterministic.'
section: 'ML & AI'
order: 1
updatedDate: 2026-12-18
status: 'evergreen'
---

## Core Principles

Every benchmark harness should be boring enough that you can re-run it six months later and trust a 1.5% delta.

- **Pin exact model snapshots** (`2026-11-01` rather than `-latest`).
- **Separate inference from grading.** Store raw JSONL traces so rubric refinements never require re-paying for API calls.
- **Record decoding parameters** (`temperature`, `top_p`, `max_tokens`, `seed`) inside the run manifest.

> **Rule of thumb:** If you can't reproduce a failure case from a single CLI command using a saved task ID, your harness needs better logging before you add more tasks.

## Minimal Directory Layout

```text
evals/
├── suites/
│   └── tool-use-v2.yaml
├── runs/
│   └── 2026-12-18_frontier-pro.jsonl
├── graders/
│   └── schema_verifier.py
└── report.py
```

## Statistical Sanity Checks

When suites are small (100–200 tasks), compute bootstrap confidence intervals before celebrating a 2-point jump. Running `k = 3` trials at `T = 0.2` often reveals flaky tasks faster than reading raw logs.
