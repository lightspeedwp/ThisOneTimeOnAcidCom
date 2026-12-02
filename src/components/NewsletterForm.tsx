/**
 * T016: Newsletter Signup Form Component
 *
 * Reusable form component for newsletter signup.
 * Features:
 * - Email input with validation on blur
 * - Optional first name field
 * - Loading state during submission
 * - Error display
 * - Responsive design
 *
 * Usage:
 * <NewsletterForm onSubscribe={async (email, firstName) => { ... }} />
 */

import { useState } from 'react';
import { useAnalytics } from '../hooks/useAnalytics';
import './NewsletterForm.css';

interface NewsletterFormProps {
  onSubscribe: (email: string, firstName: string) => Promise<void>;
}

export default function NewsletterForm({ onSubscribe }: NewsletterFormProps) {
  const { trackNewsletterSignup } = useAnalytics();
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateEmail(value: string) {
    if (!value) {
      setEmailError('Email is required');
      return false;
    }

    if (!emailRegex.test(value)) {
      setEmailError('Please enter a valid email address');
      return false;
    }

    if (value.length > 255) {
      setEmailError('Email is too long');
      return false;
    }

    setEmailError(null);
    return true;
  }

  function handleEmailBlur() {
    validateEmail(email);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError(null);

    // Validate email
    if (!validateEmail(email)) {
      return;
    }

    setIsLoading(true);

    try {
      trackNewsletterSignup(email);
      await onSubscribe(email, firstName);
      setIsSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Subscription failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  if (isSubmitted) {
    return (
      <div className="newsletter-form-success">
        <div className="success-icon">✓</div>
        <p className="success-message">
          Thanks! Check your email for the verification link.
        </p>
      </div>
    );
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      {submitError && (
        <div className="form-error-message">
          <p>{submitError}</p>
        </div>
      )}

      <div className="form-group">
        <label htmlFor="newsletter-email" className="form-label">
          Email Address <span className="form-required">*</span>
        </label>
        <input
          id="newsletter-email"
          type="email"
          className={`form-input ${emailError ? 'has-error' : ''}`}
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (emailError) {
              setEmailError(null);
            }
          }}
          onBlur={handleEmailBlur}
          disabled={isLoading}
          required
          autoComplete="email"
        />
        {emailError && <div className="form-error">{emailError}</div>}
      </div>

      <div className="form-group">
        <label htmlFor="newsletter-first-name" className="form-label">
          First Name <span className="form-optional">(optional)</span>
        </label>
        <input
          id="newsletter-first-name"
          type="text"
          className="form-input"
          placeholder="John"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          disabled={isLoading}
          autoComplete="given-name"
        />
      </div>

      <button
        type="submit"
        className="form-button"
        disabled={isLoading || !email}
        aria-busy={isLoading}
      >
        {isLoading ? 'Subscribing...' : 'Subscribe to Updates'}
      </button>

      <p className="form-note">
        We respect your privacy. <a href="#privacy">Learn more</a>
      </p>
    </form>
  );
}
