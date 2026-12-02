/**
 * MetadataPreview component — T018: Create MetadataPreview component
 *
 * Shows how the asset will appear in the catalogue after upload:
 * - Asset ID and content hash (auto-generated)
 * - Metadata fields (provenance, alt text, etc.)
 * - File format and dimensions
 * - Preview of catalogue entry
 */

import { type MediaAssetCatalogue } from '../lib/media-api-client';
import styles from './MetadataPreview.module.css';

interface MetadataPreviewProps {
  /**
   * Catalogue entry to preview (returned from upload API)
   * or null if upload hasn't completed yet
   */
  asset: MediaAssetCatalogue | null;
  isLoading?: boolean;
}

export function MetadataPreview({ asset, isLoading }: MetadataPreviewProps) {
  if (isLoading) {
    return (
      <div className={styles.preview}>
        <div className={styles.loading}>Processing asset...</div>
      </div>
    );
  }

  if (!asset) {
    return (
      <div className={styles.preview}>
        <div className={styles.placeholder}>Upload an asset to see preview</div>
      </div>
    );
  }

  return (
    <div className={styles.preview}>
      <div className={styles.section}>
        <h3 className={styles.heading}>Asset Identity</h3>
        <dl className={styles.list}>
          <dt>Asset ID</dt>
          <dd className={styles.monospace}>{asset.asset_id}</dd>

          <dt>Content Hash</dt>
          <dd className={styles.monospace}>{asset.content_hash.substring(0, 16)}...</dd>

          <dt>Format</dt>
          <dd>{asset.format.toUpperCase()}</dd>
        </dl>
      </div>

      <div className={styles.section}>
        <h3 className={styles.heading}>Metadata</h3>
        <dl className={styles.list}>
          <dt>Provenance</dt>
          <dd>{asset.provenance}</dd>

          <dt>Type</dt>
          <dd className={styles.capitalize}>{asset.original_or_derivative}</dd>

          <dt>Alt Text</dt>
          <dd>{asset.alt_text}</dd>

          <dt>Print Suitable</dt>
          <dd>{asset.print_suitable ? '✅ Yes' : '❌ No'}</dd>
        </dl>
      </div>

      {asset.dimensions && (
        <div className={styles.section}>
          <h3 className={styles.heading}>Dimensions</h3>
          <dl className={styles.list}>
            <dt>Width</dt>
            <dd>{asset.dimensions.width}px</dd>

            <dt>Height</dt>
            <dd>{asset.dimensions.height}px</dd>
          </dl>
        </div>
      )}

      {(asset.caption || asset.credits || asset.rights_notes) && (
        <div className={styles.section}>
          <h3 className={styles.heading}>Editorial Notes</h3>
          <dl className={styles.list}>
            {asset.caption && (
              <>
                <dt>Caption</dt>
                <dd>{asset.caption}</dd>
              </>
            )}

            {asset.credits && (
              <>
                <dt>Credits</dt>
                <dd>{asset.credits}</dd>
              </>
            )}

            {asset.rights_notes && (
              <>
                <dt>Rights & Usage</dt>
                <dd>{asset.rights_notes}</dd>
              </>
            )}
          </dl>
        </div>
      )}

      <div className={styles.section}>
        <h3 className={styles.heading}>Lifecycle</h3>
        <dl className={styles.list}>
          <dt>Status</dt>
          <dd className={styles.capitalize}>{asset.lifecycle_status}</dd>

          <dt>Created</dt>
          <dd>{new Date(asset.created_at).toLocaleString()}</dd>

          <dt>Storage Reference</dt>
          <dd className={styles.monospace}>{asset.storage_ref.substring(0, 32)}...</dd>
        </dl>
      </div>
    </div>
  );
}
