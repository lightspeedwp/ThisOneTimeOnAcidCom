/**
 * API routes for asset gallery operations.
 * Implements GET/PATCH/DELETE endpoints for asset management.
 */

import { z } from 'zod';
import type { AssetMetadataUpdate } from '../types/metadata';
import { mediaGallery, type ListAssetFilter } from '../services/mediaGallery';

/**
 * Request/response schemas for API validation.
 */
const ListAssetsQuerySchema = z.object({
  offset: z.coerce.number().nonnegative().default(0),
  limit: z.coerce.number().positive().max(100).default(20),
  sort: z.enum(['created_at', 'updated_at', 'filename']).default('created_at'),
  sortDir: z.enum(['asc', 'desc']).default('desc'),
  status: z.enum(['draft', 'published', 'retired']).optional(),
  type: z.string().optional(),
  usage: z.string().optional(),
  search: z.string().optional(),
});

const UpdateAssetBodySchema = z.object({
  caption: z.string().optional(),
  credits: z.string().optional(),
  rightsNotes: z.string().optional(),
  usages: z.array(z.string()).optional(),
  status: z.enum(['draft', 'published']).optional(),
});

/**
 * Response schemas.
 */
export const ListAssetsResponseSchema = z.object({
  assets: z.array(
    z.object({
      assetId: z.string(),
      filename: z.string(),
      format: z.string(),
      sizeBytes: z.number(),
      status: z.enum(['draft', 'published', 'retired']),
      caption: z.string(),
      createdAt: z.string(),
      updatedAt: z.string(),
    }),
  ),
  total: z.number(),
  offset: z.number(),
  limit: z.number(),
  hasMore: z.boolean(),
});

export const AssetDetailResponseSchema = z.object({
  assetId: z.string(),
  filename: z.string(),
  format: z.string(),
  sizeBytes: z.number(),
  contentHash: z.string(),
  status: z.enum(['draft', 'published', 'retired']),
  caption: z.string(),
  credits: z.string(),
  rightsNotes: z.string(),
  usages: z.array(z.string()),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type ListAssetsResponse = z.infer<typeof ListAssetsResponseSchema>;
export type AssetDetailResponse = z.infer<typeof AssetDetailResponseSchema>;

/**
 * Normalize asset metadata for API response.
 */
function normalizeAssetForResponse(asset: any) {
  return {
    assetId: asset.assetId,
    filename: asset.filename,
    format: asset.format,
    sizeBytes: asset.sizeBytes,
    contentHash: asset.contentHash,
    status: asset.status,
    caption: asset.caption,
    credits: asset.credits,
    rightsNotes: asset.rightsNotes,
    usages: asset.usages,
    createdAt: asset.createdAt,
    updatedAt: asset.updatedAt,
  };
}

/**
 * Handle GET /api/media - List assets with filtering and pagination.
 */
export async function handleListAssets(
  query: Record<string, any>,
): Promise<{ status: number; body: any }> {
  try {
    // Validate query parameters
    let validated;
    try {
      validated = ListAssetsQuerySchema.parse(query);
    } catch (err) {
      // Zod validation error
      const message = err instanceof Error ? err.message : String(err);
      return {
        status: 400,
        body: { error: 'Invalid query parameters', message },
      };
    }

    // Build filter
    const filter: ListAssetFilter = {};
    if (validated.status) filter.status = validated.status;
    if (validated.type) filter.type = validated.type;
    if (validated.usage) filter.usage = validated.usage;
    if (validated.search) filter.search = validated.search;

    // List assets
    const result = await mediaGallery.listAssets({
      offset: validated.offset,
      limit: validated.limit,
      sort: validated.sort,
      sortDir: validated.sortDir,
      filter,
    });

    // Format response
    const response: ListAssetsResponse = {
      assets: result.assets.map((asset) => ({
        assetId: asset.assetId,
        filename: asset.filename,
        format: asset.format,
        sizeBytes: asset.sizeBytes,
        status: asset.status,
        caption: asset.caption,
        createdAt: asset.createdAt,
        updatedAt: asset.updatedAt,
      })),
      total: result.total,
      offset: result.offset,
      limit: result.limit,
      hasMore: result.hasMore,
    };

    return { status: 200, body: response };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return {
      status: 500,
      body: { error: 'Failed to list assets', message },
    };
  }
}

/**
 * Handle GET /api/media/{assetId} - Get asset detail with metadata.
 */
export async function handleGetAsset(assetId: string): Promise<{ status: number; body: any }> {
  try {
    // Validate asset ID format (basic UUID check)
    if (!assetId || assetId.length < 1) {
      return {
        status: 400,
        body: { error: 'Invalid asset ID' },
      };
    }

    // Get asset detail
    const result = await mediaGallery.getAssetDetail(assetId, false);

    // Format response
    const response: AssetDetailResponse = normalizeAssetForResponse(result.metadata);

    return { status: 200, body: response };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);

    if (message.includes('not found') || message.includes('Asset not found')) {
      return {
        status: 404,
        body: { error: 'Asset not found', message },
      };
    }

    return {
      status: 500,
      body: { error: 'Failed to get asset', message },
    };
  }
}

/**
 * Handle PATCH /api/media/{assetId} - Update asset metadata.
 */
export async function handleUpdateAsset(assetId: string, body: any): Promise<{ status: number; body: any }> {
  try {
    // Validate request body
    let validated;
    try {
      validated = UpdateAssetBodySchema.parse(body);
    } catch (err) {
      // Zod validation error
      const message = err instanceof Error ? err.message : String(err);
      return {
        status: 400,
        body: { error: 'Invalid request body', message },
      };
    }

    // Build update payload (only include provided fields)
    const updates: AssetMetadataUpdate = {};
    if ('caption' in validated) updates.caption = validated.caption;
    if ('credits' in validated) updates.credits = validated.credits;
    if ('rightsNotes' in validated) updates.rightsNotes = validated.rightsNotes;
    if ('usages' in validated) updates.usages = validated.usages;
    if ('status' in validated) updates.status = validated.status;

    // Update asset
    const result = await mediaGallery.updateAssetMetadata(assetId, updates);

    // Format response
    const response: AssetDetailResponse = normalizeAssetForResponse(result);

    return { status: 200, body: response };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);

    if (message.includes('not found') || message.includes('Asset not found')) {
      return {
        status: 404,
        body: { error: 'Asset not found', message },
      };
    }

    if (message.includes('mutate') || message.includes('immutable')) {
      return {
        status: 409,
        body: { error: 'Cannot mutate immutable field', message },
      };
    }

    if (message.includes('validation') || message.includes('Validation')) {
      return {
        status: 400,
        body: { error: 'Validation failed', message },
      };
    }

    return {
      status: 500,
      body: { error: 'Failed to update asset', message },
    };
  }
}

/**
 * Handle DELETE /api/media/{assetId} - Retire asset.
 */
export async function handleDeleteAsset(assetId: string): Promise<{ status: number; body: any }> {
  try {
    // Retire asset
    const result = await mediaGallery.retireAsset(assetId);

    // Format response
    const response: AssetDetailResponse = normalizeAssetForResponse(result);

    return { status: 200, body: response };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);

    if (message.includes('not found') || message.includes('Asset not found')) {
      return {
        status: 404,
        body: { error: 'Asset not found', message },
      };
    }

    return {
      status: 500,
      body: { error: 'Failed to retire asset', message },
    };
  }
}

/**
 * API Routes registry for framework integration.
 */
export const mediaRoutes = {
  'GET /api/media': handleListAssets,
  'GET /api/media/:assetId': handleGetAsset,
  'PATCH /api/media/:assetId': handleUpdateAsset,
  'DELETE /api/media/:assetId': handleDeleteAsset,
};
