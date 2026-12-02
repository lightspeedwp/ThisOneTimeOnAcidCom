/**
 * T009: localStorage Utilities
 *
 * Helpers for client-side data persistence in browser localStorage.
 * Namespace: 'toa_' (ThisOneTimeOnAcid)
 * Keys: session_token, bookmarks, reading_progress, theme
 *
 * Schema: .github/specs/007-book-distribution-pages/contracts/localstorage-schema.json
 */

export interface BookmarkRecord {
  chapter_id: number;
  title?: string;
  created_at: string;
}

export interface ReadingProgressRecord {
  email?: string;
  current_chapter_id: number;
  last_visit_at: string;
  scroll_position?: number;
}

export type ThemePreference = 'light' | 'dark';

const STORAGE_KEYS = {
  SESSION_TOKEN: 'toa_session_token',
  BOOKMARKS: 'toa_bookmarks',
  READING_PROGRESS: 'toa_reading_progress',
  THEME: 'toa_theme',
} as const;

/**
 * Check if localStorage is available.
 * Falls back gracefully if storage is disabled (e.g., private browsing).
 */
function isStorageAvailable(): boolean {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

/**
 * Safely parse JSON from localStorage.
 * Returns null if parsing fails.
 */function safeJsonParse<T>(value: string | null, defaultValue: T): T {
  if (!value) return defaultValue;
  try {
    return JSON.parse(value) as T;
  } catch {
    return defaultValue;
  }
}

/**
 * Safely stringify and store in localStorage.
 * Returns false if storage fails.
 */
function safeJsonStore(key: string, value: unknown): boolean {
  if (!isStorageAvailable()) return false;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

// Session Token Operations

export function getSessionToken(): string | null {
  if (!isStorageAvailable()) return null;
  return localStorage.getItem(STORAGE_KEYS.SESSION_TOKEN);
}

export function setSessionToken(token: string): boolean {
  if (!isStorageAvailable()) return false;
  try {
    localStorage.setItem(STORAGE_KEYS.SESSION_TOKEN, token);
    return true;
  } catch {
    return false;
  }
}

export function clearSessionToken(): boolean {
  if (!isStorageAvailable()) return false;
  try {
    localStorage.removeItem(STORAGE_KEYS.SESSION_TOKEN);
    return true;
  } catch {
    return false;
  }
}

// Bookmarks Operations

export function getBookmarks(): BookmarkRecord[] {
  if (!isStorageAvailable()) return [];
  const bookmarksJson = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
  return safeJsonParse(bookmarksJson, [] as BookmarkRecord[]);
}

export function setBookmarks(bookmarks: BookmarkRecord[]): boolean {
  return safeJsonStore(STORAGE_KEYS.BOOKMARKS, bookmarks);
}

export function addBookmark(bookmark: BookmarkRecord): boolean {
  const bookmarks = getBookmarks();
  const exists = bookmarks.some((b) => b.chapter_id === bookmark.chapter_id);
  if (exists) return false; // Don't add duplicates

  bookmarks.push(bookmark);
  return setBookmarks(bookmarks);
}

export function removeBookmark(chapterId: number): boolean {
  const bookmarks = getBookmarks();
  const filtered = bookmarks.filter((b) => b.chapter_id !== chapterId);
  return setBookmarks(filtered);
}

export function isChapterBookmarked(chapterId: number): boolean {
  const bookmarks = getBookmarks();
  return bookmarks.some((b) => b.chapter_id === chapterId);
}

export function clearBookmarks(): boolean {
  if (!isStorageAvailable()) return false;
  try {
    localStorage.removeItem(STORAGE_KEYS.BOOKMARKS);
    return true;
  } catch {
    return false;
  }
}

// Reading Progress Operations

export function getReadingProgress(): ReadingProgressRecord | null {
  if (!isStorageAvailable()) return null;
  const progressJson = localStorage.getItem(STORAGE_KEYS.READING_PROGRESS);
  return safeJsonParse(progressJson, null) as ReadingProgressRecord | null;
}

export function setReadingProgress(progress: ReadingProgressRecord): boolean {
  return safeJsonStore(STORAGE_KEYS.READING_PROGRESS, progress);
}

export function getCurrentChapter(): number {
  const progress = getReadingProgress();
  return progress?.current_chapter_id ?? 1;
}

export function updateReadingProgress(chapterId: number, scrollPosition?: number): boolean {
  const progress = getReadingProgress() || { current_chapter_id: 1, last_visit_at: new Date().toISOString() };

  progress.current_chapter_id = chapterId;
  progress.last_visit_at = new Date().toISOString();

  if (scrollPosition !== undefined) {
    progress.scroll_position = scrollPosition;
  }

  return setReadingProgress(progress);
}

export function clearReadingProgress(): boolean {
  if (!isStorageAvailable()) return false;
  try {
    localStorage.removeItem(STORAGE_KEYS.READING_PROGRESS);
    return true;
  } catch {
    return false;
  }
}

// Theme Operations

export function getTheme(): ThemePreference {
  if (!isStorageAvailable()) return 'light';
  return (localStorage.getItem(STORAGE_KEYS.THEME) as ThemePreference) || 'light';
}

export function setTheme(theme: ThemePreference): boolean {
  return safeJsonStore(STORAGE_KEYS.THEME, theme);
}

export function toggleTheme(): ThemePreference {
  const current = getTheme();
  const next = current === 'light' ? 'dark' : 'light';
  setTheme(next);
  return next;
}

// Bulk Operations

export function clearAllData(): boolean {
  const results = [
    clearSessionToken(),
    clearBookmarks(),
    clearReadingProgress(),
  ];

  if (isStorageAvailable()) {
    try {
      localStorage.removeItem(STORAGE_KEYS.THEME);
    } catch {
      return false;
    }
  }

  return results.every((r) => r !== false);
}

export function exportAllData(): Record<string, unknown> | null {
  if (!isStorageAvailable()) return null;

  return {
    session_token: getSessionToken(),
    bookmarks: getBookmarks(),
    reading_progress: getReadingProgress(),
    theme: getTheme(),
  };
}
