import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Legal documents: src/content/legal/<locale>/<doc>.md. `status` is kept
 * for the company's own records only: every document is published as it is.
 */
const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    version: z.string(),
    effectiveFrom: z.coerce.date(),
    status: z.enum(['draft', 'approved']),
  }),
});

export const collections = { legal };
