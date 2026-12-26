---
title: 'Calibrating LLM-as-a-Judge'
description: 'Reducing verbosity bias, position bias, and drift when using models to grade open-ended answers.'
section: 'ML & AI'
order: 1
updatedDate: 2026-12-10
status: 'growing'
---

## Common Failure Modes

When grading open-ended responses with an LLM judge, three biases show up repeatedly:

- **Length bias:** Judges reward longer, more structured answers even when a short answer is strictly more accurate.
- **Self-preference:** A model family subtly prefers its own phrasing and formatting conventions.
- **Position bias:** In pairwise A/B comparisons, whichever answer appears first gets a 3–8% bump unless you swap positions and average.

## Calibration Habit

Before trusting a new judge prompt, hand-label **30–50 gold examples** covering clear passes, subtle failures, and borderline cases. Measure Cohen's kappa against your own labels and iterate until agreement exceeds `0.85`.
