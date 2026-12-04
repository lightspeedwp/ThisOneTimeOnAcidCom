/**
 * T022: Ebook Reader Page
 *
 * Route: /ebook
 * Main ebook reader with chapter navigation, TOC, and reading controls.
 *
 * User Story: US2 - Read the Draft Landing & Ebook Access
 */

import { useState } from 'react';
import { useParams } from 'react-router';
import { useReadingProgress } from '../hooks/useReadingProgress';
import { ReaderAccessGate } from '../app/components/pages/about/ReaderAccessGate';
import EbookReaderNav from '../components/EbookReaderNav';
import './EbookPage.css';

export default function EbookPage() {
  const params = useParams();
  const { updateProgress } = useReadingProgress();
  const [showTOC, setShowTOC] = useState(false);

  // Get chapter ID from URL param or default to 'chapter-1'
  const chapterId = params.chapterId || 'chapter-1';

  return (
    <div className="ebook-page">
      <EbookReaderNav onMenuToggle={() => setShowTOC(!showTOC)} />

      <div className="ebook-container">
        {/* Gate component handles access control and chapter display */}
        <ReaderAccessGate
          chapterId={chapterId}
          onChapterLoaded={(chapter) => {
            updateProgress(chapterId, 1, chapter.title);
          }}
        />

        {/* TOC Mobile (shown when authenticated and toggled) */}
        {showTOC && (
          <div className="ebook-toc-mobile">
            <p>Table of Contents (future implementation)</p>
          </div>
        )}
      </div>
    </div>
  );
}
