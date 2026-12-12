import React, { useRef } from 'react';
import { useNetlifyForm } from '@/app/hooks/useNetlifyForm';
import { FormSubmissionStatus } from './FormSubmissionStatus';
import { NetlifyFormFields } from './NetlifyFormFields';
import { FORM_COPY, FORM_FIELD_CONTRACTS, FORM_DESTINATIONS } from '@/app/data/mock/ui/book-forms';

export interface ContactFormProps {
  onSuccess?: () => void;
  className?: string;
}

/**
 * ContactForm — General contact form
 * Route: ContactPage (/contact)
 * Netlify form: contact
 * Fields: email (required), name (optional), enquiry type, message
 */
export const ContactForm: React.FC<ContactFormProps> = ({
  onSuccess,
  className,
}) => {
  const formRef = useRef<HTMLFormElement>(null);
  const copy = FORM_COPY['contact'];
  const destination = FORM_DESTINATIONS['contact'];
  const fieldContract = FORM_FIELD_CONTRACTS['contact'];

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
    <div className={`contact-form ${className || ''}`}>
      <form
        ref={formRef}
        name={destination}
        method="POST"
        onSubmit={handleSubmit}
        className="form form--contact"
        netlify-honeypot="netlify-honeypot"
      >
        {/* Hidden fields */}
        <NetlifyFormFields formName="contact" />

        {/* Form fields — stays mounted during pending to preserve field values on error */}
        {state !== 'success' ? (
          <div className="form__fields">
            <div className="form__group">
              <label htmlFor="email-contact" className="form__label">
                Email Address <span className="form__required">*</span>
              </label>
              <input
                id="email-contact"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                disabled={state === 'pending'}
                className="form__input"
                autoComplete="email"
              />
            </div>

            <div className="form__group">
              <label htmlFor="name-contact" className="form__label">
                Name
              </label>
              <input
                id="name-contact"
                type="text"
                name="name"
                placeholder="Your name (optional)"
                disabled={state === 'pending'}
                className="form__input"
                autoComplete="name"
              />
            </div>

            <div className="form__group">
              <label htmlFor="enquiry-contact" className="form__label">
                Enquiry Type <span className="form__required">*</span>
              </label>
              <select
                id="enquiry-contact"
                name="enquiryType"
                required
                disabled={state === 'pending'}
                className="form__select"
              >
                <option value="">Select an option</option>
                <option value="media">Media / Press</option>
                <option value="speaking">Speaking / Workshops</option>
                <option value="events">Events</option>
                <option value="publisher">Publisher / Agent</option>
                <option value="general">General Inquiry</option>
              </select>
            </div>

            <div className="form__group">
              <label htmlFor="message-contact" className="form__label">
                Message <span className="form__required">*</span>
              </label>
              <textarea
                id="message-contact"
                name="message"
                placeholder="Your message..."
                required
                disabled={state === 'pending'}
                className="form__textarea"
                rows={6}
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

export default ContactForm;
