/**
 * API client for Phase 1 media endpoints — T012: Set up API client for Phase 1 endpoints
 *
 * Wraps Phase 1 endpoints:
 * - POST /api/media/upload — Upload new asset
 * - GET /api/media/{assetId} — Retrieve asset by ID
 * - PATCH /api/media/{assetId} — Update asset metadata (Phase 2+)
 * - DELETE /api/media/{assetId} — Retire asset (Phase 2+)
 *
 * Authentication:
 * - All requests require Bearer token in Authorization header
 * - Token retrieved from auth storage (T011)
 */

import { getToken } from './auth-storage';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  status?: number;
}

export interface MediaAssetCatalogue {
  asset_id: string;
  content_hash: string;
  original_or_derivative: 'original' | 'derivative' | 'variant';
  provenance: string;
  format: string;
  dimensions?: {
    width: number;
    height: number;
  };
  print_suitable: boolean;
  alt_text: string;
  caption?: string;
  credits?: string;
  rights_notes?: string;
  usages?: string[];
  lifecycle_status: 'active' | 'retired';
  storage_ref: string;
  created_at: string;
}

class MediaApiClient {
  private baseUrl = '/api/media';

  private async request<T>(
    method: string,
    endpoint: string,
    body?: BodyInit | null,
  ): Promise<ApiResponse<T>> {
    const { token } = getToken();

    if (!token) {
      return {
        success: false,
        error: 'Authentication token not found. Please log in.',
      };
    }

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type':
            body && !(body instanceof FormData)
              ? 'application/json'
              : undefined,
        },
        body,
      });

      if (!response.ok) {
        return {
          success: false,
          error: `API error: ${response.statusText}`,
          status: response.status,
        };
      }

      const data = (await response.json()) as T;
      return { success: true, data, status: response.status };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  /**
   * Upload a new media asset
   * Maps to: POST /api/media/upload
   */
  async uploadAsset(formData: FormData): Promise<ApiResponse<MediaAssetCatalogue>> {
    const { token } = getToken();

    if (!token) {
      return {
        success: false,
        error: 'Authentication token not found.',
      };
    }

    try {
      const response = await fetch(`${this.baseUrl}/upload`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        return {
          success: false,
          error: `Upload failed: ${response.statusText}`,
          status: response.status,
        };
      }

      const data = (await response.json()) as MediaAssetCatalogue;
      return { success: true, data, status: response.status };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Upload failed',
      };
    }
  }

  /**
   * Retrieve asset by ID
   * Maps to: GET /api/media/{assetId}
   */
  async getAsset(assetId: string): Promise<ApiResponse<MediaAssetCatalogue>> {
    return this.request<MediaAssetCatalogue>('GET', `/${assetId}`);
  }

  /**
   * Update asset metadata (Phase 2+)
   * Maps to: PATCH /api/media/{assetId}
   */
  async updateAsset(
    assetId: string,
    updates: Partial<MediaAssetCatalogue>,
  ): Promise<ApiResponse<MediaAssetCatalogue>> {
    return this.request<MediaAssetCatalogue>(
      'PATCH',
      `/${assetId}`,
      JSON.stringify(updates),
    );
  }

  /**
   * Retire an asset (soft delete)
   * Maps to: DELETE /api/media/{assetId}
   */
  async retireAsset(assetId: string): Promise<ApiResponse<{ message: string }>> {
    return this.request<{ message: string }>('DELETE', `/${assetId}`);
  }
}

// Export singleton instance
export const mediaApiClient = new MediaApiClient();
