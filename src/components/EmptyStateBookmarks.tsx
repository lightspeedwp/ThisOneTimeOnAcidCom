/**
 * T051: Empty State - No Bookmarks
 *
 * Displays when reader has no bookmarks yet.
 * Encourages action with helpful messaging and CTA.
 *
 * User Story: US3 - Reading Progress
 */

import './EmptyState.scss';

export default function EmptyStateBookmarks() {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">📖</div>
      <h2 className="empty-state-title">No bookmarks yet</h2>
      <p className="empty-state-message">
        Bookmark chapters as you read to quickly find them later.
      </p>
      <p className="empty-state-hint">
        Click the star icon on any chapter to add it to your bookmarks.
      </p>
    </div>
  );
}
