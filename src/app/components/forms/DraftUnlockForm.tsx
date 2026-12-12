import React, { useRef } from 'react';
import { useNetlifyForm } from '@/app/hooks/useNetlifyForm';
import { FormSubmissionStatus } from './FormSubmissionStatus';
import { NetlifyFormFields } from './NetlifyFormFields';
import { FORM_COPY, FORM_FIELD_CONTRACTS, FORM_DESTINATIONS, FORM_SUCCESS_ROUTES } from '@/app/data/mock/ui/book-forms';

export interface DraftUnlockFormProps {
  onSuccess?: () => void;
  className?: string;
}

/**
 * DraftUnlockForm — Email opt-in for draft access
 * Routes: BookHomePage (/), ReadDraftPage (/read-the-draft)
 * Netlify form: draft-unlock
 */
export const DraftUnlockForm: React.FC<DraftUnlockFormProps> = ({
  onSuccess,
  className,
}) => {
  const formRef = useRef<HTMLFormElement>(null);
  const copy = FORM_COPY['draft-unlock'];
  const destination = FORM_DESTINATIONS['draft-unlock'];
  const fieldContract = FORM_FIELD_CONTRACTS['draft-unlock'];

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
    <div className={`draft-unlock-form ${className || ''}`}>
      <form
        ref={formRef}
        name={destination}
        method="POST"
        onSubmit={handleSubmit}
        className="form form--draft-unlock"
        netlify-honeypot="netlify-honeypot"
      >
        {/* Hidden fields */}
        <NetlifyFormFields formName="draft-unlock" />

        {/* Form fields — stays mounted during pending to preserve field values on error */}
        {state !== 'success' ? (
          <div className="form__fields">
            <div className="form__group">
              <label htmlFor="email-draft-unlock" className="form__label">
                Email Address
              </label>
              <input
                id="email-draft-unlock"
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

export default DraftUnlockForm;
