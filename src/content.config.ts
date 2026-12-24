import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
// src/content/blog/<lang>/<slug>.md. Same slug in another language = its translation.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({ title: z.string(), key: z.string().optional(), author: z.string().optional(), description: z.string(), date: z.coerce.date().optional(), updated: z.coerce.date().optional(), category: z.string(), cat: z.string().default('guide'), tool: z.string().default('merge'), takeaways: z.array(z.string()).optional(), thumbnail: z.string().optional(), tags: z.array(z.string()).default([]) })
});
export const collections = { blog };
