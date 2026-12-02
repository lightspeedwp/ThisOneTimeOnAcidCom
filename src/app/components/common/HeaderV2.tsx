import React, { useReducer, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router';
import styles from './HeaderV2.module.css';

// Navigation item interface
export interface NavItem {
  readonly label: string;
  readonly href: string;
}

// Drawer state machine
export interface DrawerState {
  isOpen: boolean;
  breakpoint: 'mobile' | 'tablet' | 'desktop';
}

export type DrawerEvent =
  | { type: 'TOGGLE' }
  | { type: 'ESCAPE' }
  | { type: 'BACKDROP_CLICK' }
  | { type: 'LINK_ACTIVATED'; samePath: boolean }
  | { type: 'ROUTE_CHANGED' }
  | { type: 'BREAKPOINT_CHANGED'; breakpoint: 'mobile' | 'tablet' | 'desktop' };

// Reducer for drawer state (mobile only)
export function drawerReducer(state: DrawerState, event: DrawerEvent): DrawerState {
  switch (event.type) {
    case 'TOGGLE':
      return state.breakpoint === 'mobile' ? { ...state, isOpen: !state.isOpen } : state;
    case 'ESCAPE':
      return state.breakpoint === 'mobile' ? { ...state, isOpen: false } : state;
    case 'BACKDROP_CLICK':
      return state.breakpoint === 'mobile' ? { ...state, isOpen: false } : state;
    case 'LINK_ACTIVATED':
      // Close drawer if same path is clicked or if moving to different path
      return state.breakpoint === 'mobile' ? { ...state, isOpen: false } : state;
    case 'ROUTE_CHANGED':
      return state.breakpoint === 'mobile' ? { ...state, isOpen: false } : state;
    case 'BREAKPOINT_CHANGED':
      // Close drawer and update breakpoint
      return { isOpen: false, breakpoint: event.breakpoint };
    default:
      return state;
  }
}

// Resolve active navigation item from pathname
export function resolveActiveHref(pathname: string, items?: readonly NavItem[]): string | null {
  if (!items || items.length === 0) return null;

  // Exact match for home
  if (pathname === '/') {
    return items.find(item => item.href === '/')?.href || null;
  }

  // Remove query string and trailing slash
  const cleanPath = pathname.split('?')[0].replace(/\/$/, '');

  // Find item matching whole-segment prefix
  for (const item of items) {
    const cleanHref = item.href.replace(/\/$/, '');
    if (cleanHref === '/' || cleanHref === '') continue;

    // Check exact match first (after cleaning)
    if (cleanPath === cleanHref) return item.href;

    // Check whole-segment prefix match
    if (cleanPath.startsWith(cleanHref + '/')) return item.href;
  }

  return null;
}

// Detect current breakpoint
function detectBreakpoint(): 'mobile' | 'tablet' | 'desktop' {
  if (typeof window === 'undefined') return 'desktop';

  const width = window.innerWidth;
  if (width < 768) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

// Primary navigation items (8-item menu from Prompt 1)
const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about-ash' },
  { label: 'The Book', href: '/the-book' },
  { label: 'Contact', href: '/contact' },
  // Hidden routes (marked but accessible)
  { label: 'Waitlist', href: '/waitlist' },
  { label: 'Journal', href: '/journal' },
  { label: 'Read the Draft', href: '/read-the-draft' },
  { label: 'Ebook', href: '/ebook' },
];

// HeaderV2 component props
export interface HeaderV2Props {
  readonly currentPath?: string;
  readonly items?: readonly NavItem[];
  readonly ariaLabel?: string;
  readonly onNavigate?: (href: string) => void;
}

export const HeaderV2: React.FC<HeaderV2Props> = ({
  currentPath,
  items = PRIMARY_NAV_ITEMS,
  ariaLabel = 'Main navigation',
  onNavigate,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = currentPath || location.pathname;

  const [drawerState, dispatch] = useReducer(drawerReducer, {
    isOpen: false,
    breakpoint: typeof window !== 'undefined' ? detectBreakpoint() : 'desktop',
  });

  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Track current breakpoint in a ref to avoid stale closure
  const breakpointRef = useRef(drawerState.breakpoint);
  breakpointRef.current = drawerState.breakpoint;

  // Handle breakpoint changes via resize events and polling
  useEffect(() => {
    const checkBreakpoint = () => {
      const newBreakpoint = detectBreakpoint();
      if (newBreakpoint !== breakpointRef.current) {
        dispatch({ type: 'BREAKPOINT_CHANGED', breakpoint: newBreakpoint });
      }
    };

    // Listen to resize events
    window.addEventListener('resize', checkBreakpoint);

    // Add polling as fallback for Playwright viewport changes (which may not trigger resize)
    // Poll frequently to catch rapid viewport changes in tests
    const pollInterval = setInterval(checkBreakpoint, 50);

    return () => {
      window.removeEventListener('resize', checkBreakpoint);
      clearInterval(pollInterval);
    };
  }, []); // Empty dependency to run once and poll continuously

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerState.isOpen) {
        dispatch({ type: 'ESCAPE' });
        toggleRef.current?.focus();
      }
    };

    if (drawerState.isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [drawerState.isOpen]);

  // Handle route changes
  useEffect(() => {
    dispatch({ type: 'ROUTE_CHANGED' });
  }, [pathname]);

  const activeHref = resolveActiveHref(pathname, items);

  const handleNavClick = (href: string) => {
    dispatch({ type: 'LINK_ACTIVATED', samePath: href === pathname });
    // Navigate using React Router
    navigate(href);
    // Call optional callback if provided
    if (onNavigate) {
      onNavigate(href);
    }
  };

  const toggleDrawer = () => {
    dispatch({ type: 'TOGGLE' });
  };

  const handleBackdropClick = () => {
    dispatch({ type: 'BACKDROP_CLICK' });
  };

  return (
    <header className={styles.header} role="banner">
      <div className={styles.headerContainer}>
        {/* Logo area */}
        <div className={styles.logoArea}>
          <a href="/" className={styles.logoLink}>
            <span className={styles.logo}>📖</span>
            <span className={styles.logoText}>This One Time On Acid</span>
          </a>
        </div>

        {/* Desktop/Tablet Navigation */}
        {drawerState.breakpoint !== 'mobile' && (
          <nav className={styles.navDesktop} aria-label={ariaLabel}>
            <ul className={styles.navList}>
              {items.map(item => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={styles.navLink}
                    aria-current={activeHref === item.href ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Mobile Navigation Toggle */}
        {drawerState.breakpoint === 'mobile' && (
          <button
            ref={toggleRef}
            className={styles.toggleButton}
            onClick={toggleDrawer}
            aria-expanded={drawerState.isOpen}
            aria-controls="nav-drawer"
            aria-label={drawerState.isOpen ? '[ X ] Menu' : '[ ≡ ] Menu'}
          >
            <span className={styles.toggleIcon}>{drawerState.isOpen ? '✕' : '≡'}</span>
            <span className={styles.toggleText}>Menu</span>
          </button>
        )}
      </div>

      {/* Mobile Drawer Navigation */}
      {drawerState.breakpoint === 'mobile' && drawerState.isOpen && (
        <>
          <div
            className={styles.backdrop}
            onClick={handleBackdropClick}
            aria-hidden="true"
          />
          <nav
            ref={drawerRef}
            id="nav-drawer"
            className={styles.navDrawer}
            aria-label={ariaLabel}
          >
            <ul className={styles.drawerList}>
              {items.map(item => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={styles.drawerLink}
                    aria-current={activeHref === item.href ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </>
      )}
    </header>
  );
};

export default HeaderV2;
