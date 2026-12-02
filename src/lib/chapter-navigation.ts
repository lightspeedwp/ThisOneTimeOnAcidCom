/**
 * T033: Chapter Navigation Logic
 *
 * Utility functions for chapter navigation in the ebook reader.
 * Handles next/previous logic with bounds checking.
 *
 * User Story: US3 - Chapter Navigation & Reading Progress
 */

export interface Chapter {
  id: string;
  number: number;
  title: string;
  content: string;
}

/**
 * Get the next chapter in sequence.
 * Returns null if already at last chapter.
 */
export function getNextChapter(
  currentChapterId: string,
  chapters: Chapter[]
): Chapter | null {
  const currentIndex = chapters.findIndex((ch) => ch.id === currentChapterId);

  if (currentIndex === -1 || currentIndex >= chapters.length - 1) {
    return null;
  }

  return chapters[currentIndex + 1];
}

/**
 * Get the previous chapter in sequence.
 * Returns null if already at first chapter.
 */
export function getPreviousChapter(
  currentChapterId: string,
  chapters: Chapter[]
): Chapter | null {
  const currentIndex = chapters.findIndex((ch) => ch.id === currentChapterId);

  if (currentIndex <= 0) {
    return null;
  }

  return chapters[currentIndex - 1];
}

/**
 * Check if navigation to next chapter is possible.
 */
export function canGoToNextChapter(currentChapterId: string, chapters: Chapter[]): boolean {
  return getNextChapter(currentChapterId, chapters) !== null;
}

/**
 * Check if navigation to previous chapter is possible.
 */
export function canGoToPreviousChapter(currentChapterId: string, chapters: Chapter[]): boolean {
  return getPreviousChapter(currentChapterId, chapters) !== null;
}

/**
 * Get chapter by ID.
 * Returns null if not found.
 */
export function getChapterById(chapterId: string, chapters: Chapter[]): Chapter | null {
  return chapters.find((ch) => ch.id === chapterId) || null;
}

/**
 * Get chapter index (0-based).
 * Returns -1 if not found.
 */
export function getChapterIndex(chapterId: string, chapters: Chapter[]): number {
  return chapters.findIndex((ch) => ch.id === chapterId);
}

/**
 * Check if chapter is first chapter.
 */
export function isFirstChapter(chapterId: string, chapters: Chapter[]): boolean {
  return getChapterIndex(chapterId, chapters) === 0;
}

/**
 * Check if chapter is last chapter.
 */
export function isLastChapter(chapterId: string, chapters: Chapter[]): boolean {
  const index = getChapterIndex(chapterId, chapters);
  return index >= 0 && index === chapters.length - 1;
}

/**
 * Get total chapter count.
 */
export function getTotalChapters(chapters: Chapter[]): number {
  return chapters.length;
}
