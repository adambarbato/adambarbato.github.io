---
title: 'KV Cache & Context Memory'
description: 'Why long contexts eat memory quickly and how Grouped-Query Attention (GQA) changes the math.'
section: 'ML & AI'
order: 2
updatedDate: 2026-11-18
status: 'growing'
---

## Back-of-the-Envelope Formula

For every token in the active context window, the KV cache stores keys and values across all layers and KV heads:

```text
KV_bytes = 2 (K & V) × num_layers × num_kv_heads × head_dim × bytes_per_elem × seq_len
```

## Why GQA Matters Locally

Models using Grouped-Query Attention (e.g., 8 KV heads instead of 40 query heads) cut KV cache memory by **5x** at 64k–128k context lengths—often the difference between fitting on a 36 GB laptop or swapping to disk.
