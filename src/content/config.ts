import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    author: z.string().default('José Luciano Gabriel'),
    description: z.string().min(10).max(160),
    image: z.string().optional(),
  }),
});

export const collections = { blog };
