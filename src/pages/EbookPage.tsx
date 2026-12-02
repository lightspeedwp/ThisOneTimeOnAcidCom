/**
 * T022: Ebook Reader Page
 *
 * Route: /ebook
 * Main ebook reader with chapter navigation, TOC, and reading controls.
 *
 * User Story: US2 - Read the Draft Landing & Ebook Access
 */

import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { useSessionAuth } from '../hooks/useSessionAuth';
import { useReadingProgress } from '../hooks/useReadingProgress';
import Chapter from '../components/Chapter';
import TableOfContents from '../components/TableOfContents';
import EbookReaderNav from '../components/EbookReaderNav';
import './EbookPage.css';

// Sample chapters data
const CHAPTERS = [
  {
    id: 'ch1',
    number: 1,
    title: 'The Beginning',
    content: `Chapter 1: The Beginning

This is a sample excerpt from Chapter 1 of "This One Time on Acid"...

[Full chapter content goes here]`,
  },
  {
    id: 'ch2',
    number: 2,
    title: 'The Journey Begins',
    content: `Chapter 2: The Journey Begins

After that fateful night, everything changed...

[Full chapter content goes here]`,
  },
  {
    id: 'ch3',
    number: 3,
    title: 'Enlightenment',
    content: `Chapter 3: Enlightenment

The profound realization came not all at once...

[Full chapter content goes here]`,
  },
];

export default function EbookPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isAuthenticated, sessionToken } = useSessionAuth();
  const { progress, updateProgress } = useReadingProgress();
  const [currentChapterId, setCurrentChapterId] = useState<string>(() => {
    // Check if chapter specified in query param (from shared link)
    const chapterParam = searchParams.get('chapter');
    if (chapterParam) {
      return chapterParam;
    }
    // Otherwise restore last read chapter or default to ch1
    return progress?.chapterId || 'ch1';
  });
  const [showTOC, setShowTOC] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated || !sessionToken) {
      navigate('/read-the-draft');
    }
  }, [isAuthenticated, sessionToken, navigate]);

  // Update progress when chapter loaded from shared link
  useEffect(() => {
    const chapterParam = searchParams.get('chapter');
    if (chapterParam && currentChapterId === chapterParam) {
      const chapter = CHAPTERS.find((ch) => ch.id === currentChapterId);
      if (chapter) {
        updateProgress(currentChapterId, chapter.number, chapter.title);
      }
    }
  }, [searchParams, currentChapterId, updateProgress]);

  const currentChapter = CHAPTERS.find((ch) => ch.id === currentChapterId);
  const currentChapterIndex = CHAPTERS.findIndex((ch) => ch.id === currentChapterId);

  function handlePreviousChapter() {
    if (currentChapterIndex > 0) {
      setCurrentChapterId(CHAPTERS[currentChapterIndex - 1].id);
      window.scrollTo(0, 0);
    }
  }

  function handleNextChapter() {
    if (currentChapterIndex < CHAPTERS.length - 1) {
      setCurrentChapterId(CHAPTERS[currentChapterIndex + 1].id);
      window.scrollTo(0, 0);
    }
  }

  function handleChapterSelect(chapterId: string) {
    const chapter = CHAPTERS.find((ch) => ch.id === chapterId);
    if (chapter) {
      setCurrentChapterId(chapterId);
      updateProgress(chapterId, chapter.number, chapter.title);
      setShowTOC(false);
      window.scrollTo(0, 0);
    }
  }

  if (!isAuthenticated) {
    return null; // Redirecting
  }

  return (
    <div className="ebook-page">
      <EbookReaderNav onMenuToggle={() => setShowTOC(!showTOC)} />

      <div className="ebook-container">
        {/* Table of Contents Sidebar */}
        {showTOC && (
          <div className="ebook-toc-mobile">
            <TableOfContents
              chapters={CHAPTERS}
              currentChapterId={currentChapterId}
              onChapterSelect={handleChapterSelect}
            />
          </div>
        )}

        {/* Main Reading Area */}
        <div className="ebook-content">
          {/* Desktop TOC Sidebar */}
          <aside className="ebook-toc-desktop">
            <TableOfContents
              chapters={CHAPTERS}
              currentChapterId={currentChapterId}
              onChapterSelect={handleChapterSelect}
            />
          </aside>

          {/* Chapter Content */}
          <main className="ebook-main">
            {currentChapter && <Chapter chapter={currentChapter} />}

            {/* Chapter Navigation */}
            <div className="ebook-navigation">
              <button
                className="ebook-nav-button ebook-nav-prev"
                onClick={handlePreviousChapter}
                disabled={currentChapterIndex === 0}
              >
                ← Previous Chapter
              </button>

              <div className="ebook-chapter-info">
                Chapter {currentChapter?.number} of {CHAPTERS.length}
              </div>

              <button
                className="ebook-nav-button ebook-nav-next"
                onClick={handleNextChapter}
                disabled={currentChapterIndex === CHAPTERS.length - 1}
              >
                Next Chapter →
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
