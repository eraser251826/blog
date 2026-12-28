import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    tabTitle: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    lang: z.enum(['zh', 'en']),
    draft: z.boolean().default(false),
    translation: z.string().optional(),
  }),
});

export const collections = { posts };


