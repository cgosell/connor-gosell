import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** First-person summary shown on the page and on cards. */
      summary: z.string(),
      /** Third-person, entity-first sentence for meta description, JSON-LD and llms.txt. */
      description: z.string(),
      kicker: z.string(),
      status: z.enum(['Live', 'In production', 'In progress', 'Archived']),
      started: z.string().optional(),
      role: z.string(),
      url: z.string().url().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(99),
      /** schema.org type for the project */
      schemaType: z.enum(['SoftwareApplication', 'WebSite', 'CreativeWork']).default('CreativeWork'),
      applicationCategory: z.string().optional(),
      org: z.string().optional(),
      stack: z.array(z.string()).default([]),
      results: z.array(z.string()).default([]),
      /** "What I'd do next" bullets */
      next: z.array(z.string()).default([]),
      related: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Notes for Connor; visible only in dev and deploy previews. */
      todo: z.array(z.string()).default([]),
    }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    projects: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, writing };
