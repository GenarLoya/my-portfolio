import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ pattern: "*/index.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "*/index.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      excerpt: z.string().optional(),
      repo_url: z.url().optional(),
      site_url: z.url().optional(),
      tags: z.array(z.string()).default([]),
      technologies: z.array(z.string()).default([]),
      cover: image().optional(),
      gallery: z.array(image()).default([]),
    }),
});

export const collections = { posts, projects };
