import { useCallback, useEffect, useRef, useState } from 'react';
import { submitNetlifyForm } from '@/app/utils/netlifyForms';

export type FormState = 'idle' | 'pending' | 'success' | 'error';

export interface UseNetlifyFormReturn {
  state: FormState;
  error?: string;
  submit: (formElement: HTMLFormElement) => Promise<void>;
  reset: () => void;
}

/**
 * State machine hook for Netlify form submission.
 *
 * Manages submission state, prevents duplicates, retains field values on error,
 * and handles cleanup on unmount.
 *
 * @param formName - Form name matching Netlify form declaration
 * @param onSuccess - Optional callback fired once on successful submission
 * @param onError - Optional callback fired on submission error
 * @returns Hook state object with submit and reset functions
 */
export function useNetlifyForm(
  formName: string,
  onSuccess?: () => void,
  onError?: (error: string) => void
): UseNetlifyFormReturn {
  const [state, setState] = useState<FormState>('idle');
  const [error, setError] = useState<string | undefined>();

  // Track submitted form for cleanup
  const formRef = useRef<HTMLFormElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const successCallbackFiredRef = useRef(false);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const submit = useCallback(
    async (formElement: HTMLFormElement) => {
      // Prevent duplicate submissions
      if (state === 'pending') {
        return;
      }

      // Store form reference for potential cleanup
      formRef.current = formElement;

      // Transition to pending state
      setState('pending');
      setError(undefined);

      try {
        // Submit form via Netlify
        const result = await submitNetlifyForm(formElement, formName);

        if (result.success) {
          // Success state
          setState('success');

          // Fire success callback once
          if (onSuccess && !successCallbackFiredRef.current) {
            successCallbackFiredRef.current = true;
            onSuccess();
          }
        } else {
          // Error state - retain field values for user correction
          setState('error');
          setError(result.error);

          // Fire error callback
          if (onError && result.error) {
            onError(result.error);
          }
        }
      } catch (err) {
        // Unexpected error
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        setState('error');
        setError(errorMessage);

        if (onError) {
          onError(errorMessage);
        }
      }
    },
    [state, formName, onSuccess, onError]
  );

  const reset = useCallback(() => {
    setState('idle');
    setError(undefined);
    successCallbackFiredRef.current = false;

    // Abort any pending request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    formRef.current = null;
  }, []);

  return {
    state,
    error,
    submit,
    reset,
  };
}
