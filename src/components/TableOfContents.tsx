/**
 * T024: Table of Contents Component
 *
 * Lists all chapters with current chapter highlighting.
 * Sticky on desktop, hamburger menu on mobile.
 *
 * User Story: US2 - Read the Draft Landing & Ebook Access
 */

interface Chapter {
  id: string;
  number: number;
  title: string;
  content: string;
}

interface TableOfContentsProps {
  chapters: Chapter[];
  currentChapterId: string;
  onChapterSelect: (chapterId: string) => void;
}

export default function TableOfContents({
  chapters,
  currentChapterId,
  onChapterSelect,
}: TableOfContentsProps) {
  return (
    <nav className="table-of-contents">
      <h2 className="toc-title">Table of Contents</h2>

      <ul className="toc-list">
        {chapters.map((chapter) => (
          <li key={chapter.id} className="toc-item">
            <button
              className={`toc-link ${currentChapterId === chapter.id ? 'toc-link-active' : ''}`}
              onClick={() => onChapterSelect(chapter.id)}
            >
              <span className="toc-number">Ch {chapter.number}</span>
              <span className="toc-title-text">{chapter.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
