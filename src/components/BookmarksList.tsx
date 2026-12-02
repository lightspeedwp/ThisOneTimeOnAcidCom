/**
 * T038: BookmarksList Component
 *
 * Display and manage saved bookmarks.
 * Click to jump to chapter, delete button to remove bookmark.
 *
 * User Story: US3 - Chapter Navigation & Reading Progress
 */

import { useBookmarks, Bookmark } from '../hooks/useBookmarks';
import './BookmarksList.css';

interface BookmarksListProps {
  currentChapterId?: string;
  onChapterSelect: (chapterId: string) => void;
}

export default function BookmarksList({ currentChapterId, onChapterSelect }: BookmarksListProps) {
  const { getBookmarksSorted, removeBookmark, clearAllBookmarks } = useBookmarks();
  const bookmarks = getBookmarksSorted();

  if (bookmarks.length === 0) {
    return (
      <div className="bookmarks-list">
        <h3 className="bookmarks-title">My Bookmarks</h3>
        <p className="bookmarks-empty">No bookmarks yet. Click the bookmark icon on chapters to save them.</p>
      </div>
    );
  }

  return (
    <div className="bookmarks-list">
      <div className="bookmarks-header">
        <h3 className="bookmarks-title">My Bookmarks</h3>
        <button
          className="bookmarks-clear-btn"
          onClick={clearAllBookmarks}
          title="Clear all bookmarks"
          aria-label="Clear all bookmarks"
        >
          Clear All
        </button>
      </div>

      <ul className="bookmarks-items">
        {bookmarks.map((bookmark) => (
          <li key={bookmark.chapterId} className="bookmark-item">
            <button
              className={`bookmark-link ${currentChapterId === bookmark.chapterId ? 'bookmark-link-active' : ''}`}
              onClick={() => onChapterSelect(bookmark.chapterId)}
            >
              <span className="bookmark-number">Ch {bookmark.chapterNumber}</span>
              <span className="bookmark-title">{bookmark.chapterTitle}</span>
            </button>

            <button
              className="bookmark-delete-btn"
              onClick={() => removeBookmark(bookmark.chapterId)}
              title={`Remove bookmark for ${bookmark.chapterTitle}`}
              aria-label={`Remove bookmark for ${bookmark.chapterTitle}`}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <p className="bookmarks-count">{bookmarks.length} bookmark{bookmarks.length !== 1 ? 's' : ''}</p>
    </div>
  );
}
