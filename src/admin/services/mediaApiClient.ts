/**
 * API client for media library Phase 1 endpoints.
 * Wraps POST /api/media/upload and GET /api/media/{assetId}
 * with Bearer token authentication and error handling.
 */

import { tokenStore } from './tokenStore';

export interface UploadResponse {
  success: boolean;
  data: {
    asset_id: string;
    storage_ref: string;
    content_hash: string;
  };
  timestamp: string;
}

export interface ErrorResponse {
  error: string;
  message: string;
  code?: string;
  details?: Record<string, unknown>;
}

export interface AssetMetadata {
  asset_id: string;
  name: string;
  format: string;
  size_bytes: number;
  content_hash: string;
  lifecycle_status: 'draft' | 'published' | 'retired';
  created_at: string;
  updated_at: string;
}

class MediaApiClient {
  private baseUrl = '/api/media';

  private async getAuthHeaders(): Promise<Record<string, string>> {
    const token = tokenStore.get();
    if (!token) {
      throw new Error('Authentication required: no bearer token found');
    }
    return {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    };
  }

  async uploadAsset(formData: FormData): Promise<UploadResponse> {
    const token = tokenStore.get();
    if (!token) {
      throw new Error('Authentication required: no bearer token found');
    }

    const response = await fetch(`${this.baseUrl}/upload`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      try {
        const error: ErrorResponse = await response.json();
        throw new Error(error.message || `Upload failed: ${response.status}`);
      } catch {
        throw new Error(`Upload failed: HTTP ${response.status}`);
      }
    }

    return response.json();
  }

  async getAsset(assetId: string): Promise<AssetMetadata> {
    const headers = await this.getAuthHeaders();

    const response = await fetch(`${this.baseUrl}/${assetId}?format=metadata`, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`Asset not found: ${assetId}`);
      }
      try {
        const error: ErrorResponse = await response.json();
        throw new Error(error.message || `Fetch failed: HTTP ${response.status}`);
      } catch {
        throw new Error(`Fetch failed: HTTP ${response.status}`);
      }
    }

    return response.json();
  }

  async downloadAsset(assetId: string): Promise<Blob> {
    const headers = await this.getAuthHeaders();

    const response = await fetch(`${this.baseUrl}/${assetId}`, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      throw new Error(`Download failed: ${response.statusText}`);
    }

    return response.blob();
  }
}

export const mediaApiClient = new MediaApiClient();
