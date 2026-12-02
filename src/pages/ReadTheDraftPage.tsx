/**
 * T021: Read the Draft Landing Page
 *
 * Route: /read-the-draft
 * Landing page for ebook access with email signup and Chapter 1 teaser.
 *
 * User Story: US2 - Read the Draft Landing & Ebook Access
 */

import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { useSessionAuth } from '../hooks/useSessionAuth';
import ReadTheDraftForm from '../components/ReadTheDraftForm';
import './ReadTheDraftPage.css';

// Chapter 1 Teaser - sample content (500-1000 words)
const CHAPTER_1_TEASER = `
Chapter 1: The Beginning

This is a sample excerpt from Chapter 1 of "This One Time on Acid" - a profound exploration of consciousness,
transformation, and the unexpected paths that lead to enlightenment.

The night air was thick with possibility. I stood at the threshold of my apartment, hand on the doorframe,
contemplating the magnitude of what I was about to do. It seemed like such a small thing, really—just swallowing
a small piece of paper. But I knew, in that way you know things before they happen, that nothing would ever be
quite the same after this moment.

Years of curiosity had led me here. Years of reading, wondering, questioning. Philosophy books lined my shelves,
each one offering glimpses into altered states of consciousness. Meditation cushions gathered dust in the corner
of my room. I had dabbled in breathwork, in visualization, in every legal avenue I could find to explore the
boundaries of human perception. And yet, here I stood on the precipice, about to take the leap that would change
everything.

The irony wasn't lost on me—I was about to undertake one of the most profound journeys of my life, and it would
begin on a Friday night in my cramped studio apartment in a forgettable part of the city. No grand setting. No
spiritual retreat. Just me, four walls, and the profound unknown.

I had read countless accounts of other people's experiences. The Reddit threads, the books, the documentaries.
I had listened to podcasts where experienced practitioners described their journeys with an eloquence that both
inspired and terrified me. Some spoke of encountering their higher selves. Others described unions with the
infinite. And then there were the horror stories—the ones who had encountered their worst fears made manifest,
the ones who had experienced temporary psychosis, the ones who questioned whether they had ever truly returned
to baseline reality.

But beneath the fear, beneath the rational arguments my left brain kept offering, there was an undeniable pull.
A calling, almost. Something that whispered that this experience was essential, that I needed to undertake this
journey to understand something fundamental about myself and the nature of reality itself.

I took a step forward, closing the apartment door behind me. There was no turning back now.

[Continue reading in the full ebook...]
`;

export default function ReadTheDraftPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isAuthenticated, sessionToken } = useSessionAuth();
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [referralSource, setReferralSource] = useState<string | null>(null);

  // If already authenticated, redirect to ebook (or specific chapter if ref param exists)
  useEffect(() => {
    if (isAuthenticated && sessionToken) {
      const refParam = searchParams.get('ref');
      if (refParam && refParam.startsWith('chapter-')) {
        // Extract chapter ID and navigate directly to that chapter
        navigate(`/ebook?chapter=${refParam.substring(8)}`);
      } else {
        navigate('/ebook');
      }
      return;
    }
  }, [isAuthenticated, sessionToken, navigate, searchParams]);

  // Handle verification query param
  useEffect(() => {
    const verifyToken = searchParams.get('verify');
    const refParam = searchParams.get('ref');

    if (refParam) {
      setReferralSource(refParam);
      // Could track this for analytics
    }

    if (verifyToken) {
      handleVerification(verifyToken);
    }
  }, [searchParams]);

  async function handleVerification(token: string) {
    setIsVerifying(true);
    setVerifyError(null);

    try {
      const response = await fetch('/api/verify-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });

      const data = await response.json();

      if (!data.success) {
        // Check if error is due to token expiry
        if (data.code === 'TOKEN_EXPIRED') {
          setVerifyError(
            'Your verification link has expired (links are valid for 24 hours). ' +
            'Please sign up again below to receive a new link.'
          );
        } else {
          setVerifyError(data.message || 'Verification failed. Please try again.');
        }
        return;
      }

      // Store session token in localStorage
      localStorage.setItem('toa_session_token', data.session_token);

      // Redirect to ebook (or specific chapter if ref param exists)
      const refParam = searchParams.get('ref');
      if (refParam && refParam.startsWith('chapter-')) {
        navigate(`/ebook?chapter=${refParam.substring(8)}`);
      } else {
        navigate('/ebook');
      }
    } catch (error) {
      setVerifyError(error instanceof Error ? error.message : 'Verification failed. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  }

  async function handleSubscribe(email: string, firstName: string) {
    try {
      const response = await fetch('/api/subscribe-read-draft', {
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

      // Show success state - email sent
      navigate('/read-the-draft/thank-you');
    } catch (error) {
      throw error;
    }
  }

  if (isVerifying) {
    return (
      <div className="read-the-draft-page">
        <div className="rtd-container">
          <h1>Verifying Email...</h1>
          <p>Please wait while we verify your email address.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="read-the-draft-page">
      <div className="rtd-container">
        {/* Book Cover & Pitch */}
        <div className="rtd-hero">
          <div className="rtd-cover">
            <div className="cover-placeholder">📖</div>
          </div>

          <div className="rtd-pitch">
            <h1>Get Free Access to "This One Time on Acid"</h1>
            <p className="rtd-subtitle">
              A profound exploration of consciousness, transformation, and the unexpected paths that lead to
              enlightenment.
            </p>

            <p className="rtd-description">
              Join thousands of readers discovering a transformative journey. Enter your email to unlock full access
              to the complete ebook.
            </p>
          </div>
        </div>

        {/* Error State */}
        {verifyError && (
          <div className="rtd-error">
            <p>{verifyError}</p>
            <p className="rtd-error-hint">Please sign up below to get a new verification link.</p>
          </div>
        )}

        {/* Signup Form */}
        <div className="rtd-form-section">
          <ReadTheDraftForm onSubscribe={handleSubscribe} />
        </div>

        {/* Chapter 1 Teaser */}
        <div className="rtd-teaser">
          <h2>Read a Preview</h2>
          <div className="teaser-content">{CHAPTER_1_TEASER}</div>
          <p className="teaser-cta">Sign up above to read the complete chapter and beyond →</p>
        </div>

        {/* Info Section */}
        <div className="rtd-info">
          <ul>
            <li>✓ Full access to all chapters</li>
            <li>✓ Read offline with bookmarks</li>
            <li>✓ Personalized reading progress</li>
            <li>✓ No ads, no distractions</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
