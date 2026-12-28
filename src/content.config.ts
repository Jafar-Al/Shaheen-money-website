import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog posts: src/content/blog/<locale>/<slug>.md, the same slug in every
 * language (src/lib/blog.ts checks it). A post carries its sources: every
 * figure, date and rule in the text is on one of the pages listed there,
 * opened and read on `checkedAt`.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    /** One part in *asterisks*: the emphasis of the display headline. */
    title: z.string().max(90).regex(/^[^*]*\*[^*]+\*[^*]*$/, 'mark exactly one *part* of the title'),
    description: z.string().min(50).max(200),
    category: z.enum(['dollars', 'costs', 'cash', 'safety', 'partners']),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    checkedAt: z.coerce.date(),
    /** Settles the order of posts published on the same day. */
    order: z.number().int(),
    /** The post's one number, set large, and what it measures. */
    figure: z.object({ value: z.string().max(8), label: z.string() }),
    sources: z.array(z.object({ name: z.string(), url: z.union([z.url(), z.string().startsWith('/')]) })).min(1),
  }),
});

/** Legal documents: src/content/legal/<locale>/<doc>.md. */
const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    version: z.string(),
    effectiveFrom: z.coerce.date(),
  }),
});

export const collections = { blog, legal };
