/**
 * EbookReaderNav Component
 *
 * Header navigation for the ebook reader.
 * Includes menu toggle, title, and user controls.
 * T039: Theme toggle button with light/dark mode icons.
 *
 * User Story: US3 - Chapter Navigation & Reading Progress
 */

import { Link } from 'react-router';
import { useTheme } from '../hooks/useTheme';

interface EbookReaderNavProps {
  onMenuToggle: () => void;
}

export default function EbookReaderNav({ onMenuToggle }: EbookReaderNavProps) {
  const { isDark, toggleTheme } = useTheme();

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
          <button
            className="ebook-nav-button ebook-theme-toggle"
            onClick={toggleTheme}
            title={isDark ? 'Light mode' : 'Dark mode'}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? '☀️' : '🌙'}
          </button>

          <Link to="/" className="ebook-nav-link">
            Exit
          </Link>
        </div>
      </div>
    </header>
  );
}
