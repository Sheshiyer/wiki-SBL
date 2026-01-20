import { defineCollection, z } from 'astro:content';

const docsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    category: z.enum([
      'product',
      'strategy',
      'market-intelligence',
      'sales-fundraising',
      'marketing-content',
      'resources'
    ]),
    order: z.number().optional(),
    icon: z.string().optional(),
    tags: z.array(z.string()).optional(),
    lastUpdated: z.string().optional(),
    relatedPages: z.array(z.string()).optional(),
  }),
});

export const collections = {
  docs: docsCollection,
};