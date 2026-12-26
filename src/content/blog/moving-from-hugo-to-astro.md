---
title: 'Moving My Personal Site from Hugo to Astro'
description: 'Why I modernized adambarbato.dev into Astro with MDX, React Islands, a structured personal wiki, and a dedicated ML benchmarks hub.'
pubDate: 2026-09-15
tags: ['Astro', 'Web', 'Meta']
interactive: false
---

Hugo + Hextra got this site online fast, and static Markdown is still hard to beat for longevity. But once I wanted to embed interactive React demos inside essays and build custom comparison views for ML benchmarks, fighting Go templates stopped feeling fun.

## What Astro Unlocks

1. **Markdown-first by default:** Blog posts and wiki pages stay plain `.md`/`.mdx` files in Git with zero runtime JS unless a page explicitly opts in.
2. **React Islands on demand:** When a post benefits from a live slider, chart, or miniature sandbox, I drop a `.tsx` component straight into MDX with `client:visible`.
3. **Typed Content Collections:** Projects, benchmarks, blog posts, and wiki notes each get Zod-validated schemas so broken frontmatter fails at build time.

This site is still intentionally simple—achromatic surfaces, crisp Geist typography, and zero decorative noise—just with room to build fun things when the post calls for it.
