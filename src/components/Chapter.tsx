/**
 * T023: Chapter Component
 *
 * Displays a single chapter with proper typography and formatting.
 * Includes responsive font sizes, line height for readability, and chapter end marker.
 * T037: Bookmark button with state indicator and toast notification.
 *
 * User Story: US2 - Read the Draft Landing & Ebook Access
 * User Story: US3 - Chapter Navigation & Reading Progress
 */

import { useState, useEffect } from 'react';
import { useBookmarks } from '../hooks/useBookmarks';
import ShareButton from './ShareButton';

interface ChapterProps {
  chapter: {
    id: string;
    number: number;
    title: string;
    content: string;
  };
}

export default function Chapter({ chapter }: ChapterProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [bookmarked, setBookmarked] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Update bookmark state when chapter changes
  useEffect(() => {
    setBookmarked(isBookmarked(chapter.id));
  }, [chapter.id, isBookmarked]);

  function handleBookmarkClick() {
    const newState = toggleBookmark(chapter.id, chapter.number, chapter.title);
    setBookmarked(newState);
    setShowToast(true);

    // Auto-dismiss toast after 2 seconds
    const timer = setTimeout(() => {
      setShowToast(false);
    }, 2000);

    return () => clearTimeout(timer);
  }

  return (
    <article className="chapter">
      <div className="chapter-header">
        <div className="chapter-header-top">
          <div>
            <span className="chapter-number">Chapter {chapter.number}</span>
            <h1 className="chapter-title">{chapter.title}</h1>
          </div>
          <div className="chapter-header-actions">
            <button
              className={`chapter-bookmark-btn ${bookmarked ? 'bookmarked' : ''}`}
              onClick={handleBookmarkClick}
              title={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
              aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
            >
              {bookmarked ? '★' : '☆'}
            </button>
            <ShareButton
              chapterId={chapter.id}
              chapterNumber={chapter.number}
              chapterTitle={chapter.title}
            />
          </div>
        </div>
      </div>

      {showToast && (
        <div className="chapter-toast">
          {bookmarked ? '✓ Bookmarked' : '✗ Bookmark removed'}
        </div>
      )}

      <div className="chapter-content">
        {chapter.content.split('\n\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="chapter-end">
        <div className="chapter-end-marker">∼ End of Chapter ∼</div>
      </div>
    </article>
  );
}
