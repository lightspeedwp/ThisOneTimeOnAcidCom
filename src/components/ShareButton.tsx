/**
 * T042: Share Button Component
 *
 * Share chapter links via email, copy link, or social media.
 * Generates share link with referral parameter: /read-the-draft?ref=chapter-{chapterId}
 *
 * User Story: US4 - Share Chapter
 */

import { useState } from 'react';
import { useAnalytics } from '../hooks/useAnalytics';
import './ShareButton.css';

interface ShareButtonProps {
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
}

export default function ShareButton({ chapterId, chapterNumber, chapterTitle }: ShareButtonProps) {
  const { trackChapterShared } = useAnalytics();
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
  const shareLink = `${baseUrl}/read-the-draft?ref=chapter-${chapterId}`;
  const shareText = `Check out Chapter ${chapterNumber}: "${chapterTitle}" from "This One Time on Acid"`;

  function handleCopyLink() {
    try {
      navigator.clipboard.writeText(shareLink);
      trackChapterShared(chapterId, chapterNumber, chapterTitle, 'copy_link');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy link:', error);
    }
  }

  function handleEmailShare() {
    trackChapterShared(chapterId, chapterNumber, chapterTitle, 'email');
    const subject = encodeURIComponent(`Check out: ${chapterTitle}`);
    const body = encodeURIComponent(`${shareText}\n\n${shareLink}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  }

  function handleTwitterShare() {
    trackChapterShared(chapterId, chapterNumber, chapterTitle, 'twitter');
    const text = encodeURIComponent(`${shareText} ${shareLink}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank', 'width=600,height=400');
  }

  function handleFacebookShare() {
    trackChapterShared(chapterId, chapterNumber, chapterTitle, 'facebook');
    const url = encodeURIComponent(shareLink);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank', 'width=600,height=400');
  }

  return (
    <div className="share-button-container">
      <button
        className="share-button"
        onClick={() => setIsOpen(!isOpen)}
        title="Share this chapter"
        aria-label="Share this chapter"
        aria-expanded={isOpen}
      >
        📤 Share
      </button>

      {isOpen && (
        <div className="share-menu">
          <div className="share-menu-title">Share Chapter {chapterNumber}</div>

          <div className="share-options">
            <button
              className="share-option"
              onClick={handleCopyLink}
              title="Copy link to clipboard"
            >
              <span className="share-icon">🔗</span>
              <span className="share-label">{copied ? 'Copied!' : 'Copy Link'}</span>
            </button>

            <button
              className="share-option"
              onClick={handleEmailShare}
              title="Share via email"
            >
              <span className="share-icon">✉️</span>
              <span className="share-label">Email</span>
            </button>

            <button
              className="share-option"
              onClick={handleTwitterShare}
              title="Share on Twitter/X"
            >
              <span className="share-icon">𝕏</span>
              <span className="share-label">Twitter</span>
            </button>

            <button
              className="share-option"
              onClick={handleFacebookShare}
              title="Share on Facebook"
            >
              <span className="share-icon">f</span>
              <span className="share-label">Facebook</span>
            </button>
          </div>

          <div className="share-link-preview">
            <p className="share-link-label">Share Link:</p>
            <code className="share-link">{shareLink}</code>
          </div>
        </div>
      )}

      {isOpen && (
        <div
          className="share-menu-backdrop"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
