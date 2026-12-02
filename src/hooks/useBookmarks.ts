/**
 * T034: useBookmarks Hook
 *
 * Custom React hook for managing bookmarked chapters.
 * Persists to localStorage with key: toa_bookmarks
 *
 * User Story: US3 - Chapter Navigation & Reading Progress
 */

import { useState, useEffect, useCallback } from 'react';

export interface Bookmark {
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
  savedAt: string; // ISO 8601 timestamp
}

const BOOKMARKS_KEY = 'toa_bookmarks';

/**
 * Hook for managing bookmarks with localStorage persistence.
 */
export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load bookmarks from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(BOOKMARKS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setBookmarks(parsed);
        }
      }
    } catch (error) {
      console.error('Failed to load bookmarks:', error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Persist bookmarks to localStorage whenever they change
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch (error) {
      console.error('Failed to save bookmarks:', error);
    }
  }, [bookmarks, isLoaded]);

  /**
   * Add a bookmark for a chapter.
   */
  const addBookmark = useCallback(
    (chapterId: string, chapterNumber: number, chapterTitle: string) => {
      setBookmarks((prev) => {
        // Check if already bookmarked
        if (prev.some((b) => b.chapterId === chapterId)) {
          return prev;
        }

        return [
          ...prev,
          {
            chapterId,
            chapterNumber,
            chapterTitle,
            savedAt: new Date().toISOString(),
          },
        ];
      });
    },
    []
  );

  /**
   * Remove a bookmark.
   */
  const removeBookmark = useCallback((chapterId: string) => {
    setBookmarks((prev) => prev.filter((b) => b.chapterId !== chapterId));
  }, []);

  /**
   * Check if a chapter is bookmarked.
   */
  const isBookmarked = useCallback(
    (chapterId: string): boolean => {
      return bookmarks.some((b) => b.chapterId === chapterId);
    },
    [bookmarks]
  );

  /**
   * Toggle bookmark for a chapter.
   * Returns true if bookmarked, false if removed.
   */
  const toggleBookmark = useCallback(
    (chapterId: string, chapterNumber: number, chapterTitle: string): boolean => {
      const bookmarked = isBookmarked(chapterId);
      if (bookmarked) {
        removeBookmark(chapterId);
      } else {
        addBookmark(chapterId, chapterNumber, chapterTitle);
      }
      return !bookmarked;
    },
    [isBookmarked, addBookmark, removeBookmark]
  );

  /**
   * Clear all bookmarks.
   */
  const clearAllBookmarks = useCallback(() => {
    setBookmarks([]);
  }, []);

  /**
   * Get all bookmarks sorted by save time (newest first).
   */
  const getBookmarksSorted = useCallback((): Bookmark[] => {
    return [...bookmarks].sort(
      (a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime()
    );
  }, [bookmarks]);

  return {
    bookmarks,
    addBookmark,
    removeBookmark,
    isBookmarked,
    toggleBookmark,
    clearAllBookmarks,
    getBookmarksSorted,
    isLoaded,
  };
}
