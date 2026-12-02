/**
 * Read the Draft Thank You Page
 *
 * Route: /read-the-draft/thank-you
 * Confirmation page after Read the Draft email signup.
 *
 * User Story: US2 - Read the Draft Landing & Ebook Access
 */

import { Link } from 'react-router';
import './ReadTheDraftThankYouPage.css';

export default function ReadTheDraftThankYouPage() {
  return (
    <div className="rtd-thank-you-page">
      <div className="rtd-thank-you-container">
        <div className="rtd-thank-you-icon">✓</div>

        <h1 className="rtd-thank-you-title">Check Your Email!</h1>

        <div className="rtd-thank-you-content">
          <p className="rtd-thank-you-message">
            We've sent you a verification link. Click it to unlock instant access to the full ebook.
          </p>

          <div className="rtd-thank-you-steps">
            <h2>What's Next?</h2>
            <ol>
              <li>Open the email we sent you</li>
              <li>Click "Verify Email" to confirm</li>
              <li>Start reading immediately!</li>
            </ol>
          </div>

          <div className="rtd-thank-you-note">
            <p>
              <strong>Can't find the email?</strong> Check your spam folder or{' '}
              <Link to="/read-the-draft">sign up again</Link> to get a new link.
            </p>
          </div>
        </div>

        <div className="rtd-thank-you-actions">
          <Link to="/" className="rtd-thank-you-button button-primary">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
