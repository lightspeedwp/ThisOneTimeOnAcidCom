/**
 * Asset metadata schema and types.
 * Extends Phase 1 catalogue with mutable fields for asset management.
 * Immutable fields prevent accidental overwrites of critical data.
 */

import { z } from 'zod';

/**
 * Immutable fields set at asset creation and never change.
 * Attempts to modify these will raise validation errors.
 */
export const ImmutableMetadataSchema = z.object({
  assetId: z.string().uuid('Asset ID must be a valid UUID'),
  contentHash: z.string().regex(/^sha256-[a-f0-9]+$/, 'Content hash must be sha256-{hex}'),
  filename: z.string().min(1, 'Filename required'),
  format: z.string().regex(/^[a-z]+\/[a-z+.-]+$/, 'Format must be valid MIME type'),
  createdAt: z.string().datetime('Created timestamp must be ISO 8601'),
  sizeBytes: z.number().int().nonnegative('Size must be non-negative'),
});

/**
 * Mutable fields can be updated after asset creation.
 * Used for editorial metadata, usage tracking, and lifecycle management.
 */
export const MutableMetadataSchema = z.object({
  usages: z.array(z.string()).default([]).describe('Asset usage contexts (e.g., "book-cover", "social")'),
  caption: z.string().default('').describe('Editorial caption or description'),
  credits: z.string().default('').describe('Creator or source attribution'),
  rightsNotes: z.string().default('').describe('Licensing, copyright, or usage restrictions'),
  status: z.enum(['draft', 'published', 'retired']).default('draft').describe('Asset lifecycle status'),
  updatedAt: z.string().datetime('Updated timestamp must be ISO 8601'),
});

/**
 * Complete AssetMetadata schema combining immutable and mutable fields.
 */
export const AssetMetadataSchema = ImmutableMetadataSchema.merge(MutableMetadataSchema);

export type AssetMetadata = z.infer<typeof AssetMetadataSchema>;
export type ImmutableMetadata = z.infer<typeof ImmutableMetadataSchema>;
export type MutableMetadata = z.infer<typeof MutableMetadataSchema>;

/**
 * Partial update schema for metadata mutations.
 * Only allows updates to mutable fields.
 */
export const AssetMetadataUpdateSchema = MutableMetadataSchema.partial().omit({
  status: true, // Status changes via dedicated retire operation
}).extend({
  status: z.enum(['draft', 'published', 'retired']).optional(),
});

export type AssetMetadataUpdate = z.infer<typeof AssetMetadataUpdateSchema>;

/**
 * Audit log entry schema tracks all metadata operations.
 */
export const AuditLogEntrySchema = z.object({
  id: z.string().uuid('Audit entry ID must be a valid UUID'),
  assetId: z.string().min(1, 'Asset ID required'),
  operation: z.enum(['create', 'read', 'update', 'retire']).describe('Operation type'),
  timestamp: z.string().datetime('Timestamp must be ISO 8601'),
  changes: z.record(z.unknown()).describe('Fields that were changed and their new values'),
  resultStatus: z.enum(['success', 'validation_error', 'not_found', 'conflict']).describe('Operation result'),
  resultMessage: z.string().optional().describe('Error message if operation failed'),
});

export type AuditLogEntry = z.infer<typeof AuditLogEntrySchema>;

/**
 * Validation helpers for safe metadata operations.
 */
export const MetadataValidation = {
  /**
   * Validate that only mutable fields are being updated.
   * Throws if immutable fields are present in update.
   */
  validateMutableOnly(updates: Record<string, unknown>): void {
    const immutableFields = ['assetId', 'contentHash', 'filename', 'format', 'createdAt', 'sizeBytes'];
    const attemptedMutations = immutableFields.filter((field) => field in updates);
    if (attemptedMutations.length > 0) {
      throw new Error(`Cannot mutate immutable field(s): ${attemptedMutations.join(', ')}`);
    }
  },

  /**
   * Validate complete metadata against schema.
   */
  validateComplete(metadata: unknown): AssetMetadata {
    return AssetMetadataSchema.parse(metadata);
  },

  /**
   * Validate metadata update against mutable schema.
   */
  validateUpdate(updates: unknown): AssetMetadataUpdate {
    const parsed = AssetMetadataUpdateSchema.parse(updates);
    this.validateMutableOnly(parsed);
    return parsed;
  },

  /**
   * Merge immutable base with mutable updates safely.
   */
  mergeUpdates(current: AssetMetadata, updates: AssetMetadataUpdate): AssetMetadata {
    this.validateMutableOnly(updates);
    return AssetMetadataSchema.parse({
      ...current,
      ...updates,
      updatedAt: new Date().toISOString(),
    });
  },
};
