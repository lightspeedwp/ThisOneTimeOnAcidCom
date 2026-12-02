/**
 * T032: Duplicate Subscription Error Component
 *
 * Displays error message when user tries to subscribe with duplicate email.
 * Includes option to retry signup or resend verification link.
 *
 * User Story: US5 - Newsletter Email Verification
 */

import { Link } from 'react-router';

interface DuplicateSubscriptionErrorProps {
  email: string;
  onRetry?: () => void;
  source?: 'newsletter' | 'read-the-draft';
}

export default function DuplicateSubscriptionError({
  email,
  onRetry,
  source = 'newsletter',
}: DuplicateSubscriptionErrorProps) {
  const signupPageUrl = source === 'newsletter' ? '/newsletter' : '/read-the-draft';

  return (
    <div className="duplicate-subscription-error">
      <div className="error-icon">⚠️</div>

      <h2 className="error-title">Email Already Subscribed</h2>

      <p className="error-message">
        The email address <strong>{email}</strong> is already subscribed.
      </p>

      <div className="error-actions">
        <p className="error-hint">What would you like to do?</p>

        <ul className="error-options">
          <li>
            <strong>Resend verification email:</strong> If you haven't verified your email yet, we can
            send you a new link. Use the form below and we'll send another verification email.
          </li>
          <li>
            <strong>Use a different email:</strong> Try signing up with a different email address.
          </li>
          <li>
            <strong>Already verified?</strong> Check your inbox for the verification email and click
            the link to complete your subscription.
          </li>
        </ul>
      </div>

      <div className="error-cta">
        <Link to={signupPageUrl} className="error-button button-primary">
          Try Again
        </Link>
      </div>
    </div>
  );
}
