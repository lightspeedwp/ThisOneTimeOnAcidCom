/**
 * T014: Newsletter Signup Page
 *
 * Route: /newsletter
 * Displays newsletter signup form and handles verification via query param.
 *
 * User Story: US1 - Newsletter Signup
 * - Email input with validation
 * - Optional first_name field
 * - Subscribe button
 * - Error handling for invalid emails and duplicates
 * - Success redirect to /newsletter/thank-you
 */

import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import NewsletterForm from '../components/NewsletterForm';
import './NewsletterPage.css';

export default function NewsletterPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);

  // Handle verification query param (?verify={token})
  useEffect(() => {
    const verifyToken = searchParams.get('verify');
    if (verifyToken) {
      handleVerification(verifyToken);
    }
  }, [searchParams]);

  async function handleVerification(token: string) {
    setIsVerifying(true);
    setVerifyError(null);

    try {
      // Call verification endpoint (Phase 5: T029)
      const response = await fetch('/api/verify-newsletter-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });

      const data = await response.json();

      if (!data.success) {
        setVerifyError(data.message || 'Verification failed. Please try again.');
        return;
      }

      // Show success message
      navigate('/newsletter/thank-you');
    } catch (error) {
      setVerifyError(
        error instanceof Error ? error.message : 'Verification failed. Please try again.'
      );
    } finally {
      setIsVerifying(false);
    }
  }

  async function handleSubscribe(email: string, firstName: string) {
    try {
      const response = await fetch('/api/subscribe-newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          first_name: firstName || undefined,
        }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || 'Subscription failed');
      }

      // Success - redirect to thank you page
      navigate('/newsletter/thank-you');
    } catch (error) {
      throw error;
    }
  }

  if (isVerifying) {
    return (
      <div className="newsletter-page">
        <div className="newsletter-container">
          <h1>Verifying Email...</h1>
          <p>Please wait while we verify your email address.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="newsletter-page">
      <div className="newsletter-container">
        <div className="newsletter-header">
          <h1>Subscribe to Updates</h1>
          <p className="newsletter-subtitle">
            Get the latest news and updates delivered to your inbox.
          </p>
        </div>

        {verifyError && (
          <div className="newsletter-error">
            <p>{verifyError}</p>
            <p className="newsletter-error-hint">
              You can sign up again below to get a new verification link.
            </p>
          </div>
        )}

        <div className="newsletter-form-wrapper">
          <NewsletterForm onSubscribe={handleSubscribe} />
        </div>

        <div className="newsletter-info">
          <p>We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </div>
    </div>
  );
}
