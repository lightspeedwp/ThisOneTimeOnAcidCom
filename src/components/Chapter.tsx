/**
 * T023: Chapter Component
 *
 * Displays a single chapter with proper typography and formatting.
 * Includes responsive font sizes, line height for readability, and chapter end marker.
 *
 * User Story: US2 - Read the Draft Landing & Ebook Access
 */

interface ChapterProps {
  chapter: {
    id: string;
    number: number;
    title: string;
    content: string;
  };
}

export default function Chapter({ chapter }: ChapterProps) {
  return (
    <article className="chapter">
      <div className="chapter-header">
        <span className="chapter-number">Chapter {chapter.number}</span>
        <h1 className="chapter-title">{chapter.title}</h1>
      </div>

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
