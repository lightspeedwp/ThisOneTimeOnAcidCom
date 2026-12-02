/**
 * Admin module exports
 * T008: React admin component structure setup
 */

// Components
export { AdminLayout } from './components/AdminLayout';

// Hooks
export { useAdminForm, createFormSubmitHandler } from './hooks/useAdminForm';

// Libraries
export {
  storeToken,
  getToken,
  clearToken,
  hasToken,
  type TokenStorageResult,
  type TokenRetrievalResult,
} from './lib/auth-storage';

export { mediaApiClient, type MediaAssetCatalogue } from './lib/media-api-client';

// Types
export type { AdminAuthContext, AdminFormConfig, MediaAssetUploadFormData, MediaAssetEditFormData } from './types';
