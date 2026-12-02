/**
 * Upload handler hook — T019: Implement upload handler in src/app/admin/hooks/useAssetUpload.ts
 *
 * Manages the upload workflow:
 * 1. Validate form data
 * 2. Create FormData with file and metadata
 * 3. Call mediaApiClient.uploadAsset()
 * 4. Handle success/error/duplicate detection
 * 5. Return asset catalogue entry
 */

import { useState, useCallback } from 'react';
import { toast } from 'sonner';
import { mediaApiClient, type MediaAssetCatalogue } from '../lib/media-api-client';
import { uploadFormSchema, type UploadFormData } from '../lib/validation-schemas';
import { classifyError, getToastOptions, type ErrorType } from '../lib/error-utils';

export interface UseAssetUploadState {
  isLoading: boolean;
  error: string | null;
  isDuplicate: boolean;
  duplicateAssetId?: string;
}

export interface UseAssetUploadResult extends UseAssetUploadState {
  uploadAsset: (data: UploadFormData) => Promise<MediaAssetCatalogue | null>;
  reset: () => void;
}

/**
 * Hook for managing asset upload workflow
 * Handles validation, API calls, duplicate detection, and error handling
 *
 * @returns Object with upload function and state
 *
 * @example
 * ```tsx
 * const { uploadAsset, isLoading, error, isDuplicate } = useAssetUpload();
 *
 * const handleSubmit = async (data: UploadFormData) => {
 *   const asset = await uploadAsset(data);
 *   if (asset) {
 *     toast.success('Asset uploaded!');
 *   }
 * };
 * ```
 */
export function useAssetUpload(): UseAssetUploadResult {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [duplicateAssetId, setDuplicateAssetId] = useState<string>();

  const uploadAsset = useCallback(
    async (data: UploadFormData): Promise<MediaAssetCatalogue | null> => {
      setIsLoading(true);
      setError(null);
      setIsDuplicate(false);

      try {
        // Validate form data
        const validated = uploadFormSchema.parse(data);

        // Create FormData for file upload
        const formData = new FormData();
        formData.append('file', validated.file);
        formData.append('original_or_derivative', validated.original_or_derivative);
        formData.append('provenance', validated.provenance);
        formData.append('print_suitable', String(validated.print_suitable));
        formData.append('alt_text', validated.alt_text);

        if (validated.dimensions) {
          formData.append('dimensions', JSON.stringify(validated.dimensions));
        }

        // Call API
        const result = await mediaApiClient.uploadAsset(formData);

        if (!result.success) {
          const error = new Error(result.error || 'Upload failed');
          const classified = classifyError(error);

          setError(classified.userMessage);
          if (classified.type === 'duplicate') {
            setIsDuplicate(true);
            toast.warning(classified.userMessage, {
              description: classified.actionable,
              ...getToastOptions('duplicate'),
            });
          } else {
            toast.error(classified.userMessage, {
              description: classified.actionable,
              ...getToastOptions(classified.type),
            });
          }
          return null;
        }

        // Success
        setIsLoading(false);
        toast.success('Asset uploaded successfully', {
          description: 'Your asset is now in the library.',
          duration: 3000,
          closeButton: true,
        });
        return result.data || null;
      } catch (err) {
        const classified = classifyError(err);
        setError(classified.userMessage);
        setIsLoading(false);

        if (classified.type === 'duplicate') {
          setIsDuplicate(true);
          toast.warning(classified.userMessage, {
            description: classified.actionable,
            ...getToastOptions('duplicate'),
          });
        } else {
          toast.error(classified.userMessage, {
            description: classified.actionable,
            ...getToastOptions(classified.type),
          });
        }
        return null;
      }
    },
    [],
  );

  const reset = useCallback(() => {
    setIsLoading(false);
    setError(null);
    setIsDuplicate(false);
    setDuplicateAssetId(undefined);
  }, []);

  return {
    uploadAsset,
    reset,
    isLoading,
    error,
    isDuplicate,
    duplicateAssetId,
  };
}
