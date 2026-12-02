/**
 * Zod validation schemas for media admin forms.
 * Matches Phase 1 catalogue schema for mutable and immutable fields.
 */

import { z } from 'zod';

export const BearerTokenSchema = z
  .string()
  .min(1, 'Bearer token required')
  .describe('Admin API Bearer token');

export const AssetUploadSchema = z.object({
  file: z
    .instanceof(File)
    .refine((f) => f.size <= 100 * 1024 * 1024, 'Max 100 MiB'),
  format: z
    .string()
    .regex(/^[a-z]+\/[a-z+.-]+$/, 'Invalid MIME type (e.g., image/jpeg)'),
  alt_text: z
    .string()
    .min(3, 'Min 3 characters')
    .max(125, 'Max 125 characters for WCAG 2.2 AA'),
  original_or_derivative: z.enum(['original', 'derivative', 'variant']),
  provenance: z.enum(['toa-original', 'inherited-ashshaw', 'unknown']),
  print_suitable: z.boolean().default(false),
});

export const AssetEditSchema = z.object({
  usages: z.array(z.string()).default([]),
  caption: z.string().default(''),
  credits: z.string().default(''),
  rights_notes: z.string().default(''),
});

export type BearerToken = z.infer<typeof BearerTokenSchema>;
export type AssetUpload = z.infer<typeof AssetUploadSchema>;
export type AssetEdit = z.infer<typeof AssetEditSchema>;
