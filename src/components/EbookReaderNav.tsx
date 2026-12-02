/**
 * EbookReaderNav Component
 *
 * Header navigation for the ebook reader.
 * Includes menu toggle, title, and user controls.
 */

import { Link } from 'react-router';

interface EbookReaderNavProps {
  onMenuToggle: () => void;
}

export default function EbookReaderNav({ onMenuToggle }: EbookReaderNavProps) {
  return (
    <header className="ebook-reader-nav">
      <div className="ebook-nav-content">
        {/* Mobile Menu Toggle */}
        <button className="ebook-menu-toggle" onClick={onMenuToggle} aria-label="Toggle menu">
          ☰ Menu
        </button>

        {/* Title */}
        <div className="ebook-nav-title">
          <Link to="/" className="ebook-nav-home">
            This One Time on Acid
          </Link>
        </div>

        {/* Right-side controls */}
        <div className="ebook-nav-controls">
          <Link to="/" className="ebook-nav-link">
            Exit
          </Link>
        </div>
      </div>
    </header>
  );
}
