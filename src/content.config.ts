import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Legal documents: src/content/legal/<locale>/<doc>.md. */
const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    version: z.string(),
    effectiveFrom: z.coerce.date(),
  }),
});

export const collections = { legal };
