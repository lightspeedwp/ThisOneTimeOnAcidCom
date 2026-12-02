/**
 * Admin module barrel exports
 * Phase 2a: Setup Infrastructure
 */

// Components
export { AdminLayout } from './components/AdminLayout';

// Hooks
export { useAssetUpload } from './hooks/useAssetUpload';

// Services
export { tokenStore } from './services/tokenStore';
export { mediaApiClient, type UploadResponse, type AssetMetadata } from './services/mediaApiClient';

// Types
export type { BearerToken, AssetUpload, AssetEdit } from './types/validation';
export { BearerTokenSchema, AssetUploadSchema, AssetEditSchema } from './types/validation';

// Pages
export { MediaAdmin } from './pages/MediaAdmin';
