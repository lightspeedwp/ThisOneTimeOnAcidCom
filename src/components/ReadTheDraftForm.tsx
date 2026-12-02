/**
 * ReadTheDraftForm Component
 *
 * Email signup form for Read the Draft landing page.
 * Reusable form with email validation and optional first name.
 */

import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { useAnalytics } from '../hooks/useAnalytics';
import './ReadTheDraftForm.css';

interface ReadTheDraftFormProps {
  onSubscribe: (email: string, firstName: string) => Promise<void>;
}

export default function ReadTheDraftForm({ onSubscribe }: ReadTheDraftFormProps) {
  const { trackReadTheDraftSignup } = useAnalytics();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [emailValidationError, setEmailValidationError] = useState<string | null>(null);

  function validateEmail(value: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  }

  function handleEmailBlur() {
    if (email && !validateEmail(email)) {
      setEmailValidationError('Please enter a valid email address');
    } else {
      setEmailValidationError(null);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    // Validate before submission
    if (!email) {
      setError('Email is required');
      return;
    }

    if (!validateEmail(email)) {
      setEmailValidationError('Please enter a valid email address');
      setError('Please fix the email address');
      return;
    }

    setIsLoading(true);

    try {
      const referralSource = searchParams.get('ref');
      trackReadTheDraftSignup(email, referralSource || undefined);
      await onSubscribe(email, firstName);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred. Please try again.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="read-the-draft-form">
      <div className="rtd-form-fields">
        <div className="rtd-form-group">
          <label htmlFor="email" className="rtd-label">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailValidationError(null);
            }}
            onBlur={handleEmailBlur}
            placeholder="you@example.com"
            className={`rtd-input ${emailValidationError ? 'rtd-input-error' : ''}`}
            disabled={isLoading}
            required
          />
          {emailValidationError && <span className="rtd-error-text">{emailValidationError}</span>}
        </div>

        <div className="rtd-form-group">
          <label htmlFor="firstName" className="rtd-label">
            First Name (Optional)
          </label>
          <input
            id="firstName"
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="John"
            className="rtd-input"
            disabled={isLoading}
            maxLength={100}
          />
        </div>
      </div>

      {error && <div className="rtd-form-error">{error}</div>}

      <button type="submit" className="rtd-submit-button" disabled={isLoading}>
        {isLoading ? 'Sending...' : 'Get Free Access'}
      </button>

      <p className="rtd-privacy-note">We respect your privacy. Unsubscribe at any time.</p>
    </form>
  );
}
