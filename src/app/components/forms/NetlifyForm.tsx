import React, { useRef } from 'react';
import { useNetlifyForm } from '@/app/hooks/useNetlifyForm';
import { FormSubmissionStatus } from './FormSubmissionStatus';
import { NetlifyFormFields } from './NetlifyFormFields';
import { FORM_COPY, FORM_FIELD_CONTRACTS, FORM_DESTINATIONS, FORM_SUCCESS_ROUTES } from '@/app/data/mock/ui/book-forms';

export interface NetlifyFormProps {
  formName: 'draft-unlock' | 'waitlist' | 'contact';
  onSuccessRoute?: boolean; // If true, redirect to thank-you page
  onSuccess?: (data: { email: string; name?: string }) => void;
  onError?: (error: string) => void;
  className?: string;
  children?: React.ReactNode;
}

/**
 * NetlifyForm — Reusable Netlify Forms submission component
 *
 * Features:
 * - Integrates useNetlifyForm state hook
 * - Displays FormSubmissionStatus feedback
 * - Renders NetlifyFormFields for form detection
 * - Handles success/thank-you page routing
 * - Full accessibility (aria-live, aria-busy, focus management)
 * - Design token styling
 */
export const NetlifyForm: React.FC<NetlifyFormProps> = ({
  formName,
  onSuccessRoute = false,
  onSuccess,
  onError,
  className,
  children,
}) => {
  const formRef = useRef<HTMLFormElement>(null);
  const copy = FORM_COPY[formName];
  const destination = FORM_DESTINATIONS[formName];
  const fieldContract = FORM_FIELD_CONTRACTS[formName];
  const successRoute = FORM_SUCCESS_ROUTES[formName];

  // State machine hook
  const { state, error, submit, reset } = useNetlifyForm(
    destination,
    (data) => {
      onSuccess?.(data);
      if (onSuccessRoute && successRoute) {
        // Redirect to thank-you page after brief delay
        setTimeout(() => {
          window.location.href = successRoute;
        }, 1500);
      }
    },
    onError
  );

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formRef.current) {
      await submit(formRef.current);
    }
  };

  return (
    <div className={`netlify-form netlify-form--${formName} ${className || ''}`}>
      {/* Form element (for Netlify detection) */}
      <form
        ref={formRef}
        name={destination}
        method="POST"
        onSubmit={handleSubmit}
        className="netlify-form__form"
        netlify-honeypot="netlify-honeypot"
      >
        {/* Hidden fields for Netlify form detection */}
        <NetlifyFormFields formName={formName} />

        {/* Form content (email, name, etc.) — stays mounted during pending to preserve field values on error */}
        {state !== 'success' ? (
          <fieldset
            className="netlify-form__fieldset"
            disabled={state === 'pending'}
          >
            {children}
          </fieldset>
        ) : null}

        {/* Submit button (disabled during pending state) */}
        {state !== 'success' ? (
          <button
            type="submit"
            className="netlify-form__button"
            disabled={state === 'pending'}
            aria-busy={state === 'pending'}
          >
            {copy.button}
          </button>
        ) : null}
      </form>

      {/* Submission status feedback (aria-live region) */}
      <FormSubmissionStatus
        state={state}
        error={error}
        message={
          state === 'pending'
            ? copy.pendingMessage
            : state === 'success'
              ? copy.successMessage
              : copy.errorMessage
        }
        onRetry={() => reset()}
      />
    </div>
  );
};

export default NetlifyForm;
