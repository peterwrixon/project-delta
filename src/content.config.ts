import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const documents = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/documents' }),
  schema: z.object({
    docId: z.string(),
    slug: z.string(),
    pillar: z.enum(['pillar-2', 'pillar-3', 'pillar-1', 'pillar-4']),
    pillarLabel: z.string(),
    docType: z.enum([
      'explainer',
      'brief',
      'methodological-note',
      'policy-paper',
      'research-paper',
    ]),
    docTypeLabel: z.string(),
    title: z.string(),
    subtitle: z.string(),
    summary: z.string(),
    modelVersion: z.string(),
    releaseVersion: z.string(),
    pageCount: z.number().int().positive(),
    pdfUrl: z.string(),
    pdfFilename: z.string(),
    pdfSizeBytes: z.number().int().positive(),
    pdfSizeLabel: z.string(),
    markdownUrl: z.string(),
    markdownSizeLabel: z.string(),
    audience: z.string(),
    sortOrder: z.number().int(),
    hasMath: z.boolean().default(false),
    hasParaAnchors: z.boolean().default(false),
    zenodoDoi: z.string(),
    zenodoUrl: z.string(),
    sourceFile: z.string(),
    lastSynced: z.string(),
  }),
});

export const collections = { documents };
