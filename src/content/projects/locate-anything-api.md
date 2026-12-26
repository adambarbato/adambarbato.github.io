---
title: "locate-anything-api"
tagline: "Lightweight OpenAI-compatible FastAPI and Hugging Face Transformers wrapper for serving Nvidia’s LocateAnything-3B model."
status: "Released"
statusColor: "green"
year: "2026"
stack: ["Python", "FastAPI", "Transformers", "Docker", "uv"]
featured: true
order: 4
repoUrl: "https://github.com/adambarbato/locate-anything-api"
---

A `uv`-based FastAPI server for [`nvidia/LocateAnything-3B`](https://huggingface.co/nvidia/LocateAnything-3B) that exposes a clean OpenAI-compatible API surface backed by Hugging Face Transformers.

## Quick Start

```bash
uv sync
uv run locateanything-api
```

## Docker with GPU Support

```bash
docker build -t locateanything-api .
docker run --rm --gpus all -p 8000:8000 \
  -e LOCATE_PRELOAD_MODEL=true \
  -v ~/.cache/huggingface:/data/huggingface \
  locateanything-api
```

## Highlights

- **OpenAI-compatible surface:** Plug Nvidia's `LocateAnything-3B` grounding model directly into existing OpenAI-style client tools and agent loops.
- **Fast `uv` & Docker packaging:** Ships with a slim Ubuntu 24.04 + `uv` Dockerfile and CUDA-ready PyTorch wheels.
- **Configurable runtime:** Tune model preloading, max image side/pixel bounds, device mapping, and `torch_dtype` cleanly via environment variables.
