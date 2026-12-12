import React, { useRef } from 'react';
import { useNetlifyForm } from '@/app/hooks/useNetlifyForm';
import { FormSubmissionStatus } from './FormSubmissionStatus';
import { NetlifyFormFields } from './NetlifyFormFields';
import { FORM_COPY, FORM_FIELD_CONTRACTS, FORM_DESTINATIONS } from '@/app/data/mock/ui/book-forms';

export interface WaitlistFormProps {
  onSuccess?: () => void;
  className?: string;
}

/**
 * WaitlistForm — Waitlist signup form
 * Route: WaitlistPage (/waitlist)
 * Netlify form: waitlist
 */
export const WaitlistForm: React.FC<WaitlistFormProps> = ({
  onSuccess,
  className,
}) => {
  const formRef = useRef<HTMLFormElement>(null);
  const copy = FORM_COPY['waitlist'];
  const destination = FORM_DESTINATIONS['waitlist'];
  const fieldContract = FORM_FIELD_CONTRACTS['waitlist'];

  const { state, error, submit, reset } = useNetlifyForm(
    destination,
    () => {
      onSuccess?.();
    }
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formRef.current) {
      await submit(formRef.current);
    }
  };

  return (
    <div className={`waitlist-form ${className || ''}`}>
      <form
        ref={formRef}
        name={destination}
        method="POST"
        onSubmit={handleSubmit}
        className="form form--waitlist"
        netlify-honeypot="netlify-honeypot"
      >
        {/* Hidden fields */}
        <NetlifyFormFields formName="waitlist" />

        {/* Form fields — stays mounted during pending to preserve field values on error */}
        {state !== 'success' ? (
          <div className="form__fields">
            <div className="form__group">
              <label htmlFor="email-waitlist" className="form__label">
                Email Address
              </label>
              <input
                id="email-waitlist"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                disabled={state === 'pending'}
                className="form__input"
                autoComplete="email"
              />
            </div>

            <button
              type="submit"
              disabled={state === 'pending'}
              aria-busy={state === 'pending'}
              className="form__button"
            >
              {copy.button}
            </button>
          </div>
        ) : null}
      </form>

      {/* Status feedback */}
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

export default WaitlistForm;
