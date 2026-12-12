import React, { useEffect, useRef } from 'react';

export interface FormSubmissionStatusProps {
  state: 'idle' | 'pending' | 'success' | 'error';
  error?: string;
  message?: string;
  onRetry?: () => void;
}

/**
 * FormSubmissionStatus — Accessible form submission feedback component
 *
 * Features:
 * - aria-live region for screen reader announcements
 * - aria-busy attribute for pending state
 * - Focus management on state change
 * - Non-color-only error display (icon + text)
 * - Design token styling (no hardcoded colors)
 * - WCAG 2.2 AA/AAA compliance
 */
export const FormSubmissionStatus: React.FC<FormSubmissionStatusProps> = ({
  state,
  error,
  message,
  onRetry,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const liveRegionRef = useRef<HTMLDivElement>(null);

  // Focus management: Move focus to feedback element on state change
  useEffect(() => {
    if (state !== 'idle' && containerRef.current) {
      containerRef.current.focus();
    }
  }, [state]);

  // Screen reader announcements
  const getLiveText = (): string => {
    switch (state) {
      case 'pending':
        return message || 'Submitting form…';
      case 'success':
        return message || 'Form submitted successfully';
      case 'error':
        return `Error: ${error || 'An error occurred. Please try again.'}`;
      default:
        return '';
    }
  };

  if (state === 'idle') {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={`form-submission form-submission--state-${state}`}
      aria-live="polite"
      aria-atomic="true"
      aria-busy={state === 'pending'}
      tabIndex={-1}
      role="status"
    >
      {/* Screen reader announcement region */}
      <div
        ref={liveRegionRef}
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
      >
        {getLiveText()}
      </div>

      {/* Loading state */}
      {state === 'pending' && (
        <div className="form-submission__loading">
          <div className="form-submission__spinner" aria-hidden="true" />
          <p className="form-submission__message">
            {message || 'Submitting…'}
          </p>
        </div>
      )}

      {/* Success state */}
      {state === 'success' && (
        <div className="form-submission__success">
          <div className="form-submission__icon" aria-hidden="true">
            ✓
          </div>
          <p className="form-submission__message">
            {message || 'Thank you! Your submission was received.'}
          </p>
        </div>
      )}

      {/* Error state */}
      {state === 'error' && (
        <div className="form-submission__error">
          <div className="form-submission__icon" aria-hidden="true">
            ⚠
          </div>
          <div className="form-submission__error-content">
            <p className="form-submission__message">
              {error || 'An error occurred. Please try again.'}
            </p>
            {onRetry && (
              <button
                className="form-submission__retry-button"
                onClick={onRetry}
                type="button"
              >
                Try again
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FormSubmissionStatus;
