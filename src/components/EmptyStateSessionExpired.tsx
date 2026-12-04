/**
 * T051: Empty State - Session Expired
 *
 * Displays when user's reading session has expired.
 * Prompts them to sign up again for continued access.
 *
 * User Story: US2 - Ebook Access
 */

import { Link } from 'react-router';
import './EmptyState.scss';

export default function EmptyStateSessionExpired() {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">⏰</div>
      <h2 className="empty-state-title">Session expired</h2>
      <p className="empty-state-message">
        Your reading session has expired after 30 days of inactivity.
      </p>
      <p className="empty-state-hint">
        Sign up again with your email to get a new verification link and continue reading.
      </p>
      <div className="empty-state-action">
        <Link to="/read-the-draft" className="empty-state-button">
          Get Access Again
        </Link>
      </div>
    </div>
  );
}
