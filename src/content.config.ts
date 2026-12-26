import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    interactive: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const wiki = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/wiki' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: z.string(),
    order: z.number().default(100),
    updatedDate: z.coerce.date(),
    status: z.enum(['evergreen', 'growing', 'seedling']).default('growing'),
    interactive: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    status: z.enum(['In Progress', 'Released']),
    statusColor: z.enum(['green', 'blue', 'orange', 'purple', 'teal']).default('green'),
    year: z.string(),
    stack: z.array(z.string()),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().optional(),
    interactive: z.boolean().default(false),
  }),
});

const benchmarks = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/benchmarks' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    updatedDate: z.coerce.date(),
    taskCount: z.number(),
    metricLabel: z.string().default('Pass@1 (%)'),
    externalUrl: z.string().url().optional(),
    repoUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    models: z.array(
      z.object({
        name: z.string(),
        provider: z.string(),
        score: z.number(),
        latencySec: z.number(),
        costPer1k: z.number(),
        type: z.enum(['frontier', 'fast', 'local']),
      })
    ),
  }),
});

export const collections = {
  blog,
  wiki,
  projects,
  benchmarks,
};
