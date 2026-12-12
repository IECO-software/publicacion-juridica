import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { CATEGORIAS } from "./lib/categorias";

const referencia = z.object({
  citation: z.string().min(1),
  url: z.string().url().optional(),
});

const articulos = defineCollection({
  loader: glob({ base: "./src/content/articulos", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    author: z.string().default("Isaac Edgar Camacho"),
    category: z.enum(CATEGORIAS),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(true),
    featured: z.boolean().default(false),
    abstract: z.string().min(1),
    introduction: z.string().optional(),
    legislation: z.array(referencia).default([]),
    jurisprudence: z.array(referencia).default([]),
    bibliography: z.array(referencia).default([]),
    conclusion: z.string().optional(),
  }),
});

export const collections = { articulos };
