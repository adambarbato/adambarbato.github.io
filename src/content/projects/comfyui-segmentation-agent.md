---
title: "ComfyUI-Segmentation-Agent"
tagline: "LLM-based character segmentation agent for ComfyUI built on SAM 3 and an iterative Vision-LLM decomposition loop."
status: "Released"
statusColor: "green"
year: "2025"
stack: ["Python", "ComfyUI", "SAM 3", "VLM Agent"]
featured: true
order: 3
repoUrl: "https://github.com/adambarbato/ComfyUI-Segmentation-Agent"
---

A ComfyUI custom node that pairs a Vision-LLM agent loop with Meta's [SAM 3](https://github.com/facebookresearch/sam3) to segment complex characters and scenes from natural-language prompts.

## How It Works

While SAM 3 excels at open-vocabulary prompts for common objects, its built-in vocabulary is narrower than a full LLM's world knowledge. ComfyUI-Segmentation-Agent runs an iterative agent loop that decomposes harder prompts—like _"woman with a bag"_ or mythical creatures—into component concepts, calls SAM 3 across sub-queries, inspects the visual results, and merges them into a single clean mask.

## Highlights

- **Iterative agent loop:** Decomposes complex or out-of-vocabulary concepts into multi-step SAM 3 segmentation calls.
- **Flexible LLM backends:** Works with local GGUF models via `llama-cpp-python` or hosted models through OpenRouter.
- **Built for ComfyUI pipelines:** Drop directly into existing ComfyUI image workflows for character isolation and masking.
