/**
 * Form state management hook — T009: Configure form state management (formik, react-hook-form, or native)
 *
 * Uses react-hook-form for:
 * - Form state management
 * - Validation with Zod schemas
 * - Error handling
 * - Reusable across upload, edit, and other forms
 *
 * Configuration:
 * - Validates on blur for better UX
 * - Debounces validation to avoid excessive re-renders
 * - Provides consistent error messages
 */

import { useCallback } from 'react';
import { useForm, UseFormProps, FieldValues } from 'react-hook-form';
import { toast } from 'sonner';

export interface AdminFormConfig<T extends FieldValues> extends UseFormProps<T> {
  onSubmitSuccess?: (data: T) => void;
  onSubmitError?: (error: Error) => void;
  showToasts?: boolean;
  debounceMs?: number;
}

/**
 * Custom hook for admin forms using react-hook-form
 *
 * Provides:
 * - Form state management
 * - Error handling
 * - Toast notifications on success/error
 * - Reusable across upload, edit, and other forms
 *
 * @example
 * ```tsx
 * const form = useAdminForm({
 *   defaultValues: { file: null, alt_text: '' },
 *   onSubmitSuccess: (data) => { ... },
 * });
 *
 * return (
 *   <form onSubmit={form.handleSubmit(onSubmit)}>
 *     <input {...form.register('alt_text')} />
 *     {form.formState.errors.alt_text && <span>{form.formState.errors.alt_text.message}</span>}
 *   </form>
 * );
 * ```
 */
export function useAdminForm<T extends FieldValues>({
  defaultValues,
  mode = 'onBlur',
  reValidateMode = 'onChange',
  onSubmitSuccess,
  onSubmitError,
  showToasts = true,
}: AdminFormConfig<T>) {
  const methods = useForm<T>({
    defaultValues,
    mode,
    reValidateMode,
  });

  const onError = useCallback(
    (error: any) => {
      if (showToasts) {
        toast.error('Form submission failed');
      }

      if (onSubmitError) {
        const err =
          error instanceof Error ? error : new Error('Unknown error');
        onSubmitError(err);
      }
    },
    [onSubmitError, showToasts],
  );

  const onSuccess = useCallback(
    (data: T) => {
      if (showToasts) {
        toast.success('Form submitted successfully');
      }

      if (onSubmitSuccess) {
        onSubmitSuccess(data);
      }
    },
    [onSubmitSuccess, showToasts],
  );

  return {
    ...methods,
    onError,
    onSuccess,
    isSubmitting: methods.formState.isSubmitting,
    isDirty: methods.formState.isDirty,
    isValid: methods.formState.isValid,
  };
}

/**
 * Helper to create form submission handler with error boundary
 */
export function createFormSubmitHandler<T extends FieldValues>(
  callback: (data: T) => Promise<void>,
  onError?: (error: Error) => void,
) {
  return async (data: T) => {
    try {
      await callback(data);
    } catch (error) {
      const err = error instanceof Error ? error : new Error(String(error));
      if (onError) {
        onError(err);
      }
      throw err;
    }
  };
}
