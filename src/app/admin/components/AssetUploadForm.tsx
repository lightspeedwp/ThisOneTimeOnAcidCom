/**
 * AssetUploadForm component — T017: Create AssetUploadForm component
 *
 * User-facing form for uploading new media assets with:
 * - File input with validation
 * - Metadata entry (provenance, alt text, etc.)
 * - Form state management via react-hook-form
 * - Error display and duplicate detection UI
 * - Upload progress indication
 */

import { useState, useRef } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@radix-ui/react-label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Checkbox } from '@/app/components/ui/checkbox';
import { uploadFormSchema, type UploadFormData } from '../lib/validation-schemas';
import { useAssetUpload } from '../hooks/useAssetUpload';
import styles from './AssetUploadForm.module.css';

interface AssetUploadFormProps {
  onUploadSuccess?: (assetId: string) => void;
  onDuplicateDetected?: (duplicateAssetId: string) => void;
}

export function AssetUploadForm({ onUploadSuccess, onDuplicateDetected }: AssetUploadFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { uploadAsset, isLoading, error, isDuplicate } = useAssetUpload();

  const form = useForm<UploadFormData>({
    resolver: zodResolver(uploadFormSchema),
    defaultValues: {
      file: undefined,
      original_or_derivative: 'original',
      provenance: '',
      print_suitable: false,
      alt_text: '',
    },
  });

  const { handleSubmit, formState: { errors } } = form;

  const onSubmit = async (data: UploadFormData) => {
    const result = await uploadAsset(data);

    if (result?.asset_id) {
      // Reset form on success
      form.reset();
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      onUploadSuccess?.(result.asset_id);
    } else if (isDuplicate && onDuplicateDetected) {
      onDuplicateDetected('');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.formSection}>
        <Label htmlFor="file">
          Media File
          <span className={styles.required}>*</span>
        </Label>
        <input
          ref={fileInputRef}
          id="file"
          type="file"
          disabled={isLoading}
          className={styles.fileInput}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              form.setValue('file', file);
            }
          }}
          aria-describedby="file-error"
        />
        {errors.file && (
          <span id="file-error" className={styles.error}>
            {errors.file.message}
          </span>
        )}
      </div>

      <div className={styles.formSection}>
        <Label htmlFor="provenance">
          Provenance / Source
          <span className={styles.required}>*</span>
        </Label>
        <Input
          {...form.register('provenance')}
          id="provenance"
          placeholder="e.g., TOA archive, Client submission"
          disabled={isLoading}
          aria-describedby="provenance-error"
        />
        {errors.provenance && (
          <span id="provenance-error" className={styles.error}>
            {errors.provenance.message}
          </span>
        )}
      </div>

      <div className={styles.formSection}>
        <Label htmlFor="original_or_derivative">
          Asset Type
          <span className={styles.required}>*</span>
        </Label>
        <Controller
          control={form.control}
          name="original_or_derivative"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="original_or_derivative" disabled={isLoading}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="original">Original TOA Asset</SelectItem>
                <SelectItem value="derivative">Derivative / Adaptation</SelectItem>
                <SelectItem value="variant">Variant (of existing)</SelectItem>
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div className={styles.formSection}>
        <Label htmlFor="alt_text">
          Alt Text (Accessibility)
          <span className={styles.required}>*</span>
        </Label>
        <textarea
          {...form.register('alt_text')}
          id="alt_text"
          placeholder="Describe the asset for screen readers (max 125 characters)"
          disabled={isLoading}
          className={styles.textarea}
          maxLength={125}
          aria-describedby="alt_text-error alt_text-hint"
        />
        <span id="alt_text-hint" className={styles.hint}>
          {form.watch('alt_text').length}/125 characters
        </span>
        {errors.alt_text && (
          <span id="alt_text-error" className={styles.error}>
            {errors.alt_text.message}
          </span>
        )}
      </div>

      <div className={styles.formSection}>
        <div className={styles.checkboxGroup}>
          <Controller
            control={form.control}
            name="print_suitable"
            render={({ field }) => (
              <Checkbox
                id="print_suitable"
                checked={field.value}
                onCheckedChange={field.onChange}
                disabled={isLoading}
              />
            )}
          />
          <Label htmlFor="print_suitable">
            Suitable for print production (high resolution, color space verified)
          </Label>
        </div>
      </div>

      {error && (
        <div className={styles.errorAlert} role="alert">
          <strong>Error:</strong> {error}
        </div>
      )}

      {isDuplicate && (
        <div className={styles.warningAlert} role="alert">
          <strong>Duplicate detected:</strong> This asset appears to already exist.
          Select "Variant" above to create a new entry.
        </div>
      )}

      <Button type="submit" disabled={isLoading} className={styles.submitButton}>
        {isLoading ? 'Uploading...' : 'Upload Asset'}
      </Button>
    </form>
  );
}
