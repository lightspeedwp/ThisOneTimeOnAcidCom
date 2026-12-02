/**
 * Custom hook for asset upload with form state management (react-hook-form + Zod).
 * Phase 2a T009: Form state management (useAssetUpload hook)
 */

import { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AssetUploadSchema, type AssetUpload } from '../types/validation';
import { mediaApiClient, type UploadResponse } from '../services/mediaApiClient';

interface UseAssetUploadState {
  loading: boolean;
  error: string | null;
  success: boolean;
  uploadedAsset: UploadResponse['data'] | null;
}

export const useAssetUpload = () => {
  const [state, setState] = useState<UseAssetUploadState>({
    loading: false,
    error: null,
    success: false,
    uploadedAsset: null,
  });

  const form = useForm<AssetUpload>({
    resolver: zodResolver(AssetUploadSchema),
    defaultValues: {
      print_suitable: false,
      original_or_derivative: 'original',
      provenance: 'toa-original',
    },
  });

  const upload = useCallback(
    async (data: AssetUpload) => {
      setState({
        loading: true,
        error: null,
        success: false,
        uploadedAsset: null,
      });

      try {
        const formData = new FormData();
        formData.append('file', data.file);
        formData.append('format', data.format);
        formData.append('alt_text', data.alt_text);
        formData.append('original_or_derivative', data.original_or_derivative);
        formData.append('provenance', data.provenance);
        formData.append('print_suitable', String(data.print_suitable));

        const response = await mediaApiClient.uploadAsset(formData);

        setState({
          loading: false,
          error: null,
          success: true,
          uploadedAsset: response.data,
        });

        form.reset();
        return response.data;
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'Upload failed';
        setState({
          loading: false,
          error: errorMessage,
          success: false,
          uploadedAsset: null,
        });
        throw err;
      }
    },
    [form]
  );

  const reset = useCallback(() => {
    setState({
      loading: false,
      error: null,
      success: false,
      uploadedAsset: null,
    });
    form.reset();
  }, [form]);

  return {
    form,
    state,
    upload,
    reset,
  };
};
