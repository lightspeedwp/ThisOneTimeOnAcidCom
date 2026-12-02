/**
 * T036: useReadingProgress Hook
 *
 * Custom React hook for tracking and persisting reading progress.
 * Persists to localStorage with key: toa_reading_progress
 * Stores: chapter_id + last_visit timestamp
 *
 * User Story: US3 - Chapter Navigation & Reading Progress
 */

import { useState, useEffect, useCallback } from 'react';

export interface ReadingProgress {
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
  lastVisitedAt: string; // ISO 8601 timestamp
}

const PROGRESS_KEY = 'toa_reading_progress';

/**
 * Hook for managing reading progress with localStorage persistence.
 */
export function useReadingProgress() {
  const [progress, setProgress] = useState<ReadingProgress | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load progress from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(PROGRESS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as ReadingProgress;
        setProgress(parsed);
      }
    } catch (error) {
      console.error('Failed to load reading progress:', error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Persist progress to localStorage whenever it changes
  useEffect(() => {
    if (!isLoaded || !progress) return;

    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch (error) {
      console.error('Failed to save reading progress:', error);
    }
  }, [progress, isLoaded]);

  /**
   * Update progress when reading a chapter.
   */
  const updateProgress = useCallback(
    (chapterId: string, chapterNumber: number, chapterTitle: string) => {
      setProgress({
        chapterId,
        chapterNumber,
        chapterTitle,
        lastVisitedAt: new Date().toISOString(),
      });
    },
    []
  );

  /**
   * Get last read chapter ID.
   */
  const getLastReadChapterId = useCallback((): string | null => {
    return progress?.chapterId || null;
  }, [progress]);

  /**
   * Get time since last visited this chapter.
   */
  const getTimeSinceLastVisit = useCallback((): string | null => {
    if (!progress) return null;

    const lastVisit = new Date(progress.lastVisitedAt);
    const now = new Date();
    const diffMs = now.getTime() - lastVisit.getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;

    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;

    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  }, [progress]);

  /**
   * Clear reading progress.
   */
  const clearProgress = useCallback(() => {
    setProgress(null);
    try {
      localStorage.removeItem(PROGRESS_KEY);
    } catch (error) {
      console.error('Failed to clear reading progress:', error);
    }
  }, []);

  /**
   * Check if there is saved progress.
   */
  const hasProgress = useCallback((): boolean => {
    return progress !== null;
  }, [progress]);

  return {
    progress,
    updateProgress,
    getLastReadChapterId,
    getTimeSinceLastVisit,
    clearProgress,
    hasProgress,
    isLoaded,
  };
}
