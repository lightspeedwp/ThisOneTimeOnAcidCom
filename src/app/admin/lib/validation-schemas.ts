/**
 * Zod validation schemas for admin forms
 * Used for form validation and type safety across upload, edit, and retire flows
 */

import { z } from 'zod';

/**
 * Asset upload form validation schema
 * Validates user input before submitting to API
 */
export const uploadFormSchema = z.object({
  file: z
    .instanceof(File)
    .refine((file) => file.size > 0, 'File is required')
    .refine((file) => file.size <= 50 * 1024 * 1024, 'File must be less than 50MB')
    .refine((file) => {
      // Allow common image, video, document formats
      const allowed = [
        'image/jpeg',
        'image/png',
        'image/webp',
        'image/gif',
        'image/svg+xml',
        'video/mp4',
        'video/webm',
        'application/pdf',
      ];
      return allowed.includes(file.type);
    }, 'File type not supported'),

  original_or_derivative: z.enum(['original', 'derivative', 'variant']).describe(
    'Whether this is an original TOA asset, a derivative adaptation, or a variant',
  ),

  provenance: z
    .string()
    .min(3, 'Provenance must be at least 3 characters')
    .max(255, 'Provenance must be less than 255 characters')
    .describe('Source of the asset (e.g., "TOA archive", "Client submission")'),

  print_suitable: z.boolean().default(false).describe('Whether asset is suitable for print production'),

  alt_text: z
    .string()
    .min(3, 'Alt text must be at least 3 characters')
    .max(125, 'Alt text must be less than 125 characters (WCAG 2.2 AA compliant)')
    .describe('Alternative text for accessibility and SEO'),

  dimensions: z
    .object({
      width: z.number().positive('Width must be positive'),
      height: z.number().positive('Height must be positive'),
    })
    .optional()
    .describe('Image/video dimensions (auto-detected if available)'),
});

export type UploadFormData = z.infer<typeof uploadFormSchema>;

/**
 * Asset edit form validation schema
 * Validates editable metadata fields only (immutable fields excluded)
 */
export const editFormSchema = z.object({
  caption: z
    .string()
    .max(500, 'Caption must be less than 500 characters')
    .optional()
    .describe('Editorial label or description'),

  credits: z
    .string()
    .max(255, 'Credits must be less than 255 characters')
    .optional()
    .describe('Creator or photographer attribution'),

  rights_notes: z
    .string()
    .max(500, 'Rights notes must be less than 500 characters')
    .optional()
    .describe('Licensing, copyright, or usage restrictions'),

  usages: z.array(z.string()).default([]).describe('Contexts where this asset is used'),
});

export type EditFormData = z.infer<typeof editFormSchema>;
