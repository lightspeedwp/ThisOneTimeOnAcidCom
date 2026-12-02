/**
 * Type definitions for the TOA media library (spec 002)
 *
 * These types are used across all phases and ensure consistency
 * between upload, retrieval, validation, and catalogue operations.
 */

/** Asset lifecycle states from spec 002, SC-002 */
export type AssetLifecycleStatus = "draft" | "published" | "retired";

/** Asset entity with all required and optional fields per spec 002, FR-006 */
export interface Asset {
  /** Unique identifier (UUID v4) */
  asset_id: string;

  /** Original filename or descriptive name */
  name: string;

  /** MIME type (e.g., "image/jpeg", "application/pdf") */
  format: string;

  /** SHA-256 hash of asset content for duplicate detection (FR-003) */
  content_hash: string;

  /** File size in bytes */
  size_bytes: number;

  /** Asset dimensions: { width, height } for images, null for non-visual */
  dimensions: { width: number; height: number } | null;

  /** Lifecycle status: draft (not yet live), published (live), or retired (deprecated) */
  lifecycle_status: AssetLifecycleStatus;

  /** Reference to storage location in Netlify Blobs (Q4 decision) */
  storage_ref: string;

  /** Provenance: "toa-original" (accepted), "inherited-ashshaw" (rejected), "unknown" */
  provenance: "toa-original" | "inherited-ashshaw" | "unknown";

  /** Rights and licensing information */
  rights_status: {
    /** Owner of copyright/rights */
    owner?: string;

    /** License type or link (e.g., "CC-BY-4.0") */
    license?: string;

    /** Additional terms or notes */
    notes?: string;
  };

  /** Accessibility metadata per WCAG 2.2 AA (FR-006) */
  accessibility: {
    /** Alt text for screen readers (required for images) */
    alt_text: string;

    /** Captions for video/audio content */
    captions?: string;

    /** Transcript for audio content */
    transcript?: string;
  };

  /** Timestamps in ISO 8601 UTC */
  created_at: string;
  updated_at: string;
  published_at?: string; // when lifecycle_status changed to "published"
  retired_at?: string; // when lifecycle_status changed to "retired"
}

/** Catalogue entry linking asset to metadata (spec 002, FR-002) */
export interface CatalogueEntry {
  /** Reference to the Asset */
  asset_id: string;

  /** Whether the asset is in the live catalogue (Q5 decision: Git-tracked JSON) */
  in_catalogue: boolean;

  /** Associated metadata */
  tags?: string[];
  collection?: string;
  notes?: string;
}

/** Storage provider evaluation result (spec 002, FR-010) */
export interface StorageProvider {
  name: string; // "Netlify Blobs", "GitHub LFS", "Cloudinary", etc.
  evaluated_at: string;
  score: number; // 0–100 based on CR criteria
  strengths: string[];
  weaknesses: string[];
  recommendation: "approved" | "deferred" | "rejected";
}

/** Validation result for a single asset check (spec 002, FR-014) */
export interface ValidationResult {
  asset_id: string;
  check_type:
    | "content-hash"
    | "provenance"
    | "metadata-schema"
    | "lifecycle-state"
    | "storage-access"
    | "accessibility";
  status: "passed" | "failed" | "warning";
  severity?: "critical" | "high" | "medium" | "low";
  message: string;
  timestamp: string;
}

/** Error response format (consistent across all endpoints) */
export interface ErrorResponse {
  error: string;
  message: string;
  code?: string;
  details?: Record<string, unknown>;
}

/** Success response wrapper for API endpoints */
export interface SuccessResponse<T = unknown> {
  success: true;
  data: T;
  timestamp: string;
}
