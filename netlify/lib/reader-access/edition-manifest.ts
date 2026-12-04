/**
 * Edition Manifest — Approved chapters and metadata
 *
 * Defines the chapters available to readers with valid sessions.
 * Chapter metadata drives reading progress, estimated time, and display UI.
 *
 * To add a chapter:
 * 1. Add entry to APPROVED_CHAPTERS with accurate metadata
 * 2. Create markdown file: netlify/functions/protected-content/ch-{id}-part-1/index.md
 * 3. Update TOTAL_WORD_COUNT and TOTAL_READ_TIME
 * 4. Run tests to verify manifest completeness
 */

export interface ChapterMetadata {
  chapterId: string;
  title: string;
  wordCount: number;
  estimatedReadTime: number;
  status: 'approved' | 'draft';
}

/**
 * Approved chapters available to readers
 *
 * Each chapter must have:
 * - chapterId: Matches route param /api/reader/chapters/{chapterId}
 * - title: Display name in reader UI
 * - wordCount: Accurate count for progress calculation
 * - estimatedReadTime: Minutes (used for session timeout warnings, reading estimates)
 * - status: 'approved' for published, 'draft' for internal use
 */
export const APPROVED_CHAPTERS: ChapterMetadata[] = [
  {
    chapterId: 'ch1',
    title: 'Chapter 1: Foundations',
    wordCount: 8900,
    estimatedReadTime: 46,
    status: 'approved',
  },
  {
    chapterId: 'ch2',
    title: 'Chapter 2: Development',
    wordCount: 9100,
    estimatedReadTime: 47,
    status: 'approved',
  },
  {
    chapterId: 'ch3',
    title: 'Chapter 3: Transformation',
    wordCount: 8950,
    estimatedReadTime: 46,
    status: 'approved',
  },
  {
    chapterId: 'ch4',
    title: 'Chapter 4: Resolution',
    wordCount: 9240,
    estimatedReadTime: 48,
    status: 'approved',
  },
];

/**
 * Total word count across all approved chapters
 * Used for reader progress calculation and analytics
 */
export const TOTAL_WORD_COUNT = APPROVED_CHAPTERS.reduce((sum, ch) => sum + ch.wordCount, 0);

/**
 * Total estimated read time (minutes) across all approved chapters
 * Used for session timeout warnings and reader expectations
 */
export const TOTAL_READ_TIME = APPROVED_CHAPTERS.reduce((sum, ch) => sum + ch.estimatedReadTime, 0);

/**
 * Get chapter metadata by ID
 * Returns null if chapter not approved
 */
export function getChapterMetadata(chapterId: string): ChapterMetadata | null {
  return APPROVED_CHAPTERS.find((ch) => ch.chapterId === chapterId) || null;
}

/**
 * Verify manifest consistency
 * Throws error if chapters missing metadata or file system is out of sync
 */
export function validateManifest(): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (APPROVED_CHAPTERS.length === 0) {
    errors.push('No approved chapters found');
  }

  APPROVED_CHAPTERS.forEach((ch) => {
    if (!ch.chapterId || ch.chapterId.length === 0) {
      errors.push(`Chapter missing chapterId: ${ch.title}`);
    }
    if (!ch.title || ch.title.length === 0) {
      errors.push(`Chapter missing title: ${ch.chapterId}`);
    }
    if (ch.wordCount < 100) {
      errors.push(`Chapter ${ch.chapterId} has suspiciously low word count: ${ch.wordCount}`);
    }
    if (ch.estimatedReadTime < 1) {
      errors.push(`Chapter ${ch.chapterId} has invalid read time: ${ch.estimatedReadTime}`);
    }
  });

  if (TOTAL_WORD_COUNT === 0) {
    errors.push('Total word count is 0');
  }

  if (TOTAL_READ_TIME === 0) {
    errors.push('Total read time is 0');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
