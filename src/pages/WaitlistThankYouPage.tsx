/**
 * Waitlist Thank You Page
 *
 * Route: /waitlist/thank-you
 * Confirmation page after successful waitlist signup.
 *
 * User Story: Book Launch Waitlist
 * - Confirmation message
 * - Next steps (check email, verify link)
 * - Link back to home
 */

import { Link } from 'react-router';
import './WaitlistThankYouPage.css';

export default function WaitlistThankYouPage() {
  return (
    <div className="waitlist-thank-you-page">
      <div className="thank-you-container">
        <div className="thank-you-icon">✓</div>

        <h1 className="thank-you-title">You're on the Waitlist!</h1>

        <div className="thank-you-content">
          <p className="thank-you-message">
            Thanks for your interest in This One Time on Acid. We've sent you a confirmation email.
          </p>

          <div className="thank-you-steps">
            <h2>What's Next?</h2>
            <ol>
              <li>Open the email we sent you</li>
              <li>Click the confirmation link</li>
              <li>You'll be first to know when the book launches!</li>
            </ol>
          </div>

          <div className="thank-you-note">
            <p>
              <strong>Can't find the email?</strong> Check your spam folder or{' '}
              <Link to="/waitlist">sign up again</Link> to get a new confirmation link.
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
