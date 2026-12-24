import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const files = (folder: string) => glob({ pattern: '**/*.md', base: `./src/content/${folder}` });

const base = z.object({
  title: z.string(),
  summary: z.string(),
  draft: z.boolean().default(false), // true hides the entry from the site
});
const dated = base.extend({ date: z.coerce.date() });

export const collections = {
  projects: defineCollection({
    loader: files('projects'),
    schema: ({ image }) =>
      base.extend({
        order: z.number(), // 1 comes first
        tools: z.array(z.string()).default([]),
        image: image().optional(), // logo or picture, shown on a white panel
        code: z.url().optional(),
        demo: z.url().optional(),
      }),
  }),
  blogs: defineCollection({ loader: files('blogs'), schema: dated }),
  research: defineCollection({
    loader: files('research'),
    schema: dated.extend({
      authors: z.array(z.string()),
      venue: z.string().optional(),
      pdf: z.string().optional(),
      code: z.url().optional(),
    }),
  }),
};
