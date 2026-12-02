/**
 * Admin UI type definitions for media library management
 * T008: Admin component structure — types foundation
 */

export interface AdminAuthContext {
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

export interface AdminFormConfig {
  debounceMs?: number;
  validateOnBlur?: boolean;
  validateOnChange?: boolean;
}

export interface MediaAssetUploadFormData {
  file: File | null;
  original_or_derivative: 'original' | 'derivative' | 'variant';
  provenance: string;
  print_suitable: boolean;
  alt_text: string;
  dimensions?: {
    width: number;
    height: number;
  };
}

export interface MediaAssetEditFormData {
  caption?: string;
  credits?: string;
  rights_notes?: string;
  usages?: string[];
}
