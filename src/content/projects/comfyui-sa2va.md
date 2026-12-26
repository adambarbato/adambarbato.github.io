---
title: "ComfyUI-Sa2VA"
tagline: "A ComfyUI custom node implementation for ByteDance’s Sa2VA multimodal model, bringing grounded natural-language image segmentation into ComfyUI workflows."
status: "Released"
statusColor: "green"
year: "2025"
stack: ["Python", "ComfyUI", "SAM 2", "PyTorch"]
featured: true
order: 2
repoUrl: "https://github.com/adambarbato/ComfyUI-Sa2VA"
---

A ComfyUI node implementation for [ByteDance's Sa2VA](https://github.com/bytedance/Sa2VA) (_Segment Anything 2 Video Assistant_) image models, combining SAM 2 dense mask prediction with a full Vision-Language Model directly inside ComfyUI.

## Why Sa2VA in ComfyUI?

Unlike Grounded SAM / Grounding DINO pipelines that rely on short open-vocabulary object labels, Sa2VA uses a full VLLM trained end-to-end to emit SAM 2 segmentation masks. That lets workflows target much longer, more descriptive natural-language prompts—such as specific clothing, poses, or spatial relationships—within a single node.

## Highlights

- **Grounded multimodal understanding:** Leverages Sa2VA's VLLM + SAM 2 architecture for precise referring segmentation.
- **Drop-in ComfyUI integration:** Outputs standard ComfyUI masks ready to chain into inpainting, compositing, or relighting graphs.
- **Complex natural-language prompts:** Handles nuanced phrasing that short-vocabulary grounding detectors miss.
