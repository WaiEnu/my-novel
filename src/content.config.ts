import { defineCollection} from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const chapters = defineCollection({
  loader: glob({ base: './src/content/chapters', pattern: '**.md' }),
  schema: z.object({
    title: z.string(),
    cover: z.string().optional(),
    publishedAt: z.date(),
    order: z.number(),
  }),
});

export const collections = { chapters };