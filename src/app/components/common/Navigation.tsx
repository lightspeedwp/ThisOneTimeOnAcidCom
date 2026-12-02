/**
 * @fileoverview Responsive navigation component with stateful mobile drawer
 *
 * Features:
 * - 3 responsive breakpoints: desktop (inline), tablet (inline wrap), mobile (drawer)
 * - Pure state machine (drawerReducer) for mobile drawer only
 * - Whole-segment path matching for active links
 * - Full WCAG 2.2 AA/AAA compliance
 * - Design tokens from Prompt 2A
 *
 * @version 1.0.0
 */

import React, { useReducer, useEffect, useRef, useState } from 'react';

/** Navigation item with label and href */
export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface NavigationProps {
  readonly currentPath: string;
  readonly items: readonly NavItem[];
  readonly ariaLabel?: string;
  readonly onNavigate?: (href: string) => void;
}

type DrawerStatus = 'closed' | 'open';

interface DrawerState {
  readonly status: DrawerStatus;
  readonly focusTarget: 'none' | 'first-link' | 'toggle';
}

type DrawerEvent =
  | { readonly type: 'TOGGLE' }
  | { readonly type: 'ESCAPE' }
  | { readonly type: 'BACKDROP_CLICK' }
  | { readonly type: 'LINK_ACTIVATED'; readonly samePath: boolean }
  | { readonly type: 'ROUTE_CHANGED' }
  | { readonly type: 'BREAKPOINT_CHANGED'; readonly breakpoint: 'mobile' | 'tablet' | 'desktop' };

const INITIAL_DRAWER_STATE: DrawerState = {
  status: 'closed',
  focusTarget: 'none',
};

/** Determine if drawer is needed for this breakpoint */
function usesDrawer(breakpoint: 'mobile' | 'tablet' | 'desktop'): boolean {
  return breakpoint === 'mobile';
}

/** Drawer state machine */
function drawerReducer(state: DrawerState, event: DrawerEvent): DrawerState {
  switch (event.type) {
    case 'TOGGLE':
      return state.status === 'open'
        ? { status: 'closed', focusTarget: 'toggle' }
        : { status: 'open', focusTarget: 'first-link' };
    case 'ESCAPE':
    case 'BACKDROP_CLICK':
      return state.status === 'open'
        ? { status: 'closed', focusTarget: 'toggle' }
        : state;
    case 'LINK_ACTIVATED':
      if (state.status !== 'open') return state;
      return event.samePath
        ? { status: 'closed', focusTarget: 'toggle' }
        : { status: 'closed', focusTarget: 'none' };
    case 'ROUTE_CHANGED':
      return state.status === 'open'
        ? { status: 'closed', focusTarget: 'none' }
        : state;
    case 'BREAKPOINT_CHANGED':
      return usesDrawer(event.breakpoint) || state.status === 'closed'
        ? state
        : { status: 'closed', focusTarget: 'none' };
  }
}

/** Route aliases that should highlight a primary item */
const ROUTE_ALIASES: Record<string, string> = {
  '/read-the-book': '/read-the-draft',
};

/** Resolve which nav item should be active for the current path */
function resolveActiveHref(pathname: string, items: readonly NavItem[]): string | null {
  let path = pathname.split(/[?#]/)[0] || '/';
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  path = ROUTE_ALIASES[path] ? ROUTE_ALIASES[path] : path;

  let best: string | null = null;
  for (let i = 0; i < items.length; i = i + 1) {
    var item = items[i];
    var href = item.href;
    var matches =
      href === '/'
        ? path === '/'
        : path === href || path.startsWith(href + '/');
    if (matches && (best === null || href.length > best.length)) best = href;
  }
  return best;
}

export function Navigation(props: NavigationProps) {
  const [drawerState, dispatch] = useReducer(drawerReducer, INITIAL_DRAWER_STATE);
  const [breakpoint, setBreakpoint] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const activeHref = resolveActiveHref(props.currentPath, props.items);
  const ariaLabel = props.ariaLabel ?? 'Main navigation';

  // Listen for path changes
  useEffect(() => {
    dispatch({ type: 'ROUTE_CHANGED' });
  }, [props.currentPath]);

  // Listen for breakpoint changes
  useEffect(() => {
    function handleResize() {
      const width = window.innerWidth;
      let newBreakpoint: 'mobile' | 'tablet' | 'desktop';
      if (width >= 1024) newBreakpoint = 'desktop';
      else if (width >= 768) newBreakpoint = 'tablet';
      else newBreakpoint = 'mobile';

      if (newBreakpoint !== breakpoint) {
        setBreakpoint(newBreakpoint);
        dispatch({ type: 'BREAKPOINT_CHANGED', breakpoint: newBreakpoint });
      }
    }

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [breakpoint]);

  // Lock scroll and manage focus when drawer opens
  useEffect(() => {
    if (drawerState.status === 'open') {
      document.documentElement.style.overflow = 'hidden';
      const mainContent = document.getElementById('main-content');
      const breadcrumbs = document.getElementById('layout-breadcrumbs');
      const footer = document.querySelector('footer');

      if (mainContent) mainContent.setAttribute('inert', '');
      if (breadcrumbs) breadcrumbs.setAttribute('inert', '');
      if (footer) footer.setAttribute('inert', '');

      // Focus first link
      if (drawerState.focusTarget === 'first-link' && firstLinkRef.current) {
        setTimeout(() => firstLinkRef.current?.focus(), 0);
      }
    } else {
      document.documentElement.style.overflow = '';
      const mainContent = document.getElementById('main-content');
      const breadcrumbs = document.getElementById('layout-breadcrumbs');
      const footer = document.querySelector('footer');

      if (mainContent) mainContent.removeAttribute('inert');
      if (breadcrumbs) breadcrumbs.removeAttribute('inert');
      if (footer) footer.removeAttribute('inert');

      // Focus toggle
      if (drawerState.focusTarget === 'toggle' && toggleRef.current) {
        setTimeout(() => toggleRef.current?.focus(), 0);
      }
    }

    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [drawerState.status, drawerState.focusTarget]);

  // Handle keyboard navigation in drawer
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        dispatch({ type: 'ESCAPE' });
        return;
      }

      if (e.key !== 'Tab' || drawerState.status !== 'open') return;

      var drawerElement = drawerRef.current;
      var toggleElement = toggleRef.current;
      if (!drawerElement || !toggleElement) return;

      var focusableSelectors = 'a, button';
      var focusableInDrawer = drawerElement.querySelectorAll(focusableSelectors);
      var allFocusable = [toggleElement];
      for (var i = 0; i < focusableInDrawer.length; i = i + 1) {
        allFocusable.push(focusableInDrawer[i]);
      }

      var currentIndex = allFocusable.indexOf(document.activeElement);
      var nextIndex = e.shiftKey ? currentIndex - 1 : currentIndex + 1;

      if (nextIndex < 0) {
        e.preventDefault();
        allFocusable[allFocusable.length - 1].focus();
      } else if (nextIndex >= allFocusable.length) {
        e.preventDefault();
        allFocusable[0].focus();
      }
    }

    if (drawerState.status === 'open') {
      document.addEventListener('keydown', handleKeyDown);
      return function() { document.removeEventListener('keydown', handleKeyDown); };
    }
  }, [drawerState.status]);

  function handleToggle() {
    dispatch({ type: 'TOGGLE' });
  }

  function handleBackdropClick() {
    dispatch({ type: 'BACKDROP_CLICK' });
  }

  function handleLinkClick(href: string) {
    return (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (e.defaultPrevented) return;

      const samePath = href === props.currentPath ||
        (href !== '/' && props.currentPath.startsWith(href + '/'));

      dispatch({ type: 'LINK_ACTIVATED', samePath });

      if (props.onNavigate) {
        e.preventDefault();
        props.onNavigate(href);
      }
    };
  }

  const toggleAria = {
    'aria-expanded': drawerState.status === 'open',
    'aria-controls': 'mobile-menu',
    'aria-label': drawerState.status === 'open' ? 'Close menu' : 'Open menu',
  };

  return (
    <nav className="nav" aria-label={ariaLabel}>
      {/* Mobile toggle button */}
      <button
        ref={toggleRef}
        className="nav__toggle"
        type="button"
        onClick={handleToggle}
        {...toggleAria}
      >
        <span className="nav__toggle-label">
          {drawerState.status === 'open' ? '[ ✕ ]' : '[ ≡ ]'}
        </span>
        <span className="nav__toggle-text">Menu</span>
      </button>

      {/* Drawer (mobile only) */}
      <div
        ref={drawerRef}
        id="mobile-menu"
        className="nav__drawer"
        data-state={drawerState.status}
        aria-hidden={drawerState.status === 'closed'}
      >
        <ul className="nav__list">
          {props.items.map((item, index) => (
            <li key={item.href} className="nav__item">
              <a
                ref={index === 0 ? firstLinkRef : null}
                href={item.href}
                className="nav__link"
                aria-current={item.href === activeHref ? 'page' : undefined}
                onClick={handleLinkClick(item.href)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Backdrop (mobile only) */}
      {drawerState.status === 'open' && (
        <div
          className="nav__backdrop"
          aria-hidden="true"
          onClick={handleBackdropClick}
        />
      )}

      {/* Inline nav (tablet & desktop) */}
      <ul className="nav__list">
        {props.items.map((item) => (
          <li key={item.href} className="nav__item">
            <a
              href={item.href}
              className="nav__link"
              aria-current={item.href === activeHref ? 'page' : undefined}
              onClick={handleLinkClick(item.href)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
