/**
 * T015: Newsletter Thank You Page
 *
 * Route: /newsletter/thank-you
 * Confirmation page after successful email subscription.
 *
 * User Story: US1 - Newsletter Signup
 * - Confirmation message
 * - Next steps (check email, verify link)
 * - Link back to home
 */

import { Link } from 'react-router-dom';
import './NewsletterThankYouPage.css';

export default function NewsletterThankYouPage() {
  return (
    <div className="newsletter-thank-you-page">
      <div className="thank-you-container">
        <div className="thank-you-icon">✓</div>

        <h1 className="thank-you-title">Thanks for Signing Up!</h1>

        <div className="thank-you-content">
          <p className="thank-you-message">
            We've sent you a verification email. Please check your inbox and click the link to
            confirm your subscription.
          </p>

          <div className="thank-you-steps">
            <h2>What's Next?</h2>
            <ol>
              <li>Open the email we sent you</li>
              <li>Click the "Verify Email" button</li>
              <li>You're all set! You'll start receiving updates</li>
            </ol>
          </div>

          <div className="thank-you-note">
            <p>
              <strong>Can't find the email?</strong> Check your spam folder or{' '}
              <Link to="/newsletter">sign up again</Link> to get a new verification link.
            </p>
          </div>
        </div>

        <div className="thank-you-actions">
          <Link to="/" className="thank-you-button button-primary">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
