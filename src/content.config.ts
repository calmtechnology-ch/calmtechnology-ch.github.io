import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/data/projects' }),
  schema: z.object({
    id: z.string().min(1),
    name: z.string().min(1),
    description_fr: z.string().min(1),
    description_en: z.string().min(1),
    category: z.enum(['libraries', 'tools', 'applications', 'experiments']),
    hardware: z.array(z.string()).default([]),
    technologies: z.array(z.string()).default([]),
    version: z.string().nullable().default(null),
    status: z.enum(['active', 'prototype', 'experimental', 'archived', 'unknown']).default('unknown'),
    license: z.string().nullable().optional().default(null),
    validation_fr: z.string().nullable().optional().default(null),
    validation_en: z.string().nullable().optional().default(null),
    features_fr: z.array(z.string()).optional().default([]),
    features_en: z.array(z.string()).optional().default([]),
    compatibility_fr: z.string().nullable().optional().default(null),
    compatibility_en: z.string().nullable().optional().default(null),
    appUrl: z.url().nullable().optional().default(null),
    appCta_fr: z.string().nullable().optional().default(null),
    appCta_en: z.string().nullable().optional().default(null),
    githubUrl: z.url().nullable().default(null),
    image: z.string().nullable().optional().default(null),
    featured: z.boolean().optional().default(false),
    public: z.boolean().default(false),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.coerce.date(),
    lang: z.enum(['fr', 'en']),
    translationId: z.string().min(1),
    category: z.string().min(1),
    tags: z.array(z.string()).default([]),
    image: z.string().nullable().optional(),
    imageAlt: z.string().nullable().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, articles };
