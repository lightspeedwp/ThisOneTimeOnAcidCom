/**
 * Contact Thank You Page
 *
 * Route: /contact/thank-you
 * Confirmation page after successful contact form submission.
 *
 * User Story: Book Contact Form
 * - Confirmation message
 * - Next steps (email received, response timeline)
 * - Link back to home
 */

import { Link } from 'react-router';
import './ContactThankYouPage.css';

export default function ContactThankYouPage() {
  return (
    <div className="contact-thank-you-page">
      <div className="thank-you-container">
        <div className="thank-you-icon">✓</div>

        <h1 className="thank-you-title">Message Received!</h1>

        <div className="thank-you-content">
          <p className="thank-you-message">
            Thanks for getting in touch. We've received your message and will get back to you as soon as possible.
          </p>

          <div className="thank-you-steps">
            <h2>What's Next?</h2>
            <ol>
              <li>We'll review your enquiry</li>
              <li>You'll hear from us via email</li>
              <li>We typically respond within 2–3 business days</li>
            </ol>
          </div>

          <div className="thank-you-note">
            <p>
              <strong>Didn't receive a confirmation email?</strong> Check your spam folder or{' '}
              <Link to="/contact">send another message</Link> to reach out again.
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
