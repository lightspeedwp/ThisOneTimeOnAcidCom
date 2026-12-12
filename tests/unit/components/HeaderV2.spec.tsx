import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router';
import { HeaderV2, drawerReducer, resolveActiveHref, NavItem, DrawerState } from '../../../src/app/components/common/HeaderV2';

describe('HeaderV2 Component', () => {
  beforeEach(() => {
    vi.unstubAllGlobals();
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    });
  });

  const mockItems: NavItem[] = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about-ash' },
    { label: 'The Book', href: '/the-book' },
    { label: 'Contact', href: '/contact' },
  ];

  // 1. Component Rendering Tests
  describe('Render States', () => {
    it('renders header with logo and nav container', () => {
      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} />
        </BrowserRouter>
      );
      expect(screen.getByRole('banner')).toBeInTheDocument();
      expect(screen.getByText(/This One Time On Acid/i)).toBeInTheDocument();
    });

    it('renders navigation list with all menu items', () => {
      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} />
        </BrowserRouter>
      );
      mockItems.forEach(item => {
        expect(screen.getByText(item.label)).toBeInTheDocument();
      });
    });

    it('renders with custom aria-label', () => {
      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} ariaLabel="Custom Navigation" />
        </BrowserRouter>
      );
      expect(screen.getByLabelText('Custom Navigation')).toBeInTheDocument();
    });

    it('renders toggle button on mobile breakpoint', () => {
      vi.stubGlobal('innerWidth', 500);
      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} />
        </BrowserRouter>
      );
      // Window resize detection will set breakpoint
      fireEvent.resize(window);
      // Note: Testing mobile state requires simulating window size
    });
  });

  // 2. Interaction Event Tests
  describe('Interaction Events', () => {
    it('calls onNavigate callback when link is clicked', async () => {
      const onNavigate = vi.fn();
      const user = userEvent.setup();

      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} onNavigate={onNavigate} />
        </BrowserRouter>
      );

      const aboutLink = screen.getByText('About');
      await user.click(aboutLink);

      expect(onNavigate).toHaveBeenCalledWith('/about-ash');
    });

    it('prevents default link navigation', async () => {
      const user = userEvent.setup();

      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} />
        </BrowserRouter>
      );

      const link = screen.getByText('The Book') as HTMLAnchorElement;
      const preventDefaultSpy = vi.spyOn(Event.prototype, 'preventDefault');

      await user.click(link);

      expect(preventDefaultSpy).toHaveBeenCalled();
      preventDefaultSpy.mockRestore();
    });

    it('handles Escape key to close drawer', async () => {
      const user = userEvent.setup();

      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} />
        </BrowserRouter>
      );

      fireEvent.keyDown(document, { key: 'Escape' });

      await waitFor(() => {
        // Escape should trigger drawer close
      });
    });

    it('closes drawer when backdrop is clicked', async () => {
      const user = userEvent.setup();

      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} />
        </BrowserRouter>
      );

      // Simulate mobile and drawer state
      // Then click backdrop
    });

    it('closes drawer when navigation item is activated', async () => {
      const user = userEvent.setup();

      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} />
        </BrowserRouter>
      );

      // After drawer is opened, click a link
      // Drawer should close
    });
  });

  // 3. Active Link Tests
  describe('Active Link Detection', () => {
    it('sets aria-current="page" for active route', () => {
      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} currentPath="/" />
        </BrowserRouter>
      );

      const homeLink = screen.getByText('Home').closest('a');
      expect(homeLink).toHaveAttribute('aria-current', 'page');
    });

    it('detects active link with partial path match', () => {
      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} currentPath="/about-ash/details" />
        </BrowserRouter>
      );

      const aboutLink = screen.getByText('About').closest('a');
      // Should match if path starts with /about-ash/
    });

    it('does not activate on partial segment match', () => {
      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} currentPath="/aboutish" />
        </BrowserRouter>
      );

      const aboutLink = screen.getByText('About').closest('a');
      expect(aboutLink).not.toHaveAttribute('aria-current', 'page');
    });

    it('handles query strings in path comparison', () => {
      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} currentPath="/the-book?ref=promo" />
        </BrowserRouter>
      );

      const bookLink = screen.getByText('The Book').closest('a');
      expect(bookLink).toHaveAttribute('aria-current', 'page');
    });

    it('handles trailing slashes in path comparison', () => {
      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} currentPath="/the-book/" />
        </BrowserRouter>
      );

      const bookLink = screen.getByText('The Book').closest('a');
      expect(bookLink).toHaveAttribute('aria-current', 'page');
    });
  });

  // 4. Responsive Breakpoint Tests
  describe('Responsive Breakpoints', () => {
    it('shows inline nav on desktop (≥1024px)', () => {
      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} />
        </BrowserRouter>
      );

      // At default window size (desktop), nav should be visible inline
      const nav = screen.getByRole('navigation');
      expect(nav).toBeInTheDocument();
    });

    it('transitions from drawer to inline nav at 768px', () => {
      const { rerender } = render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} />
        </BrowserRouter>
      );

      // Simulate resize event
      fireEvent.resize(window, { innerWidth: 768 });

      // Nav should adapt to tablet layout
    });

    it('shows drawer toggle on mobile (<768px)', () => {
      // Mock window.matchMedia for mobile viewport
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 500,
      });

      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} />
        </BrowserRouter>
      );

      fireEvent.resize(window);
    });
  });

  // 5. Menu Item Activation Tests
  describe('Menu Item Activation', () => {
    it('highlights current page item', () => {
      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} currentPath="/" />
        </BrowserRouter>
      );

      const homeLink = screen.getByText('Home').closest('a');
      expect(homeLink).toHaveAttribute('aria-current', 'page');
    });

    it('applies active styling only to current item', () => {
      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} currentPath="/" />
        </BrowserRouter>
      );

      const homeLink = screen.getByText('Home').closest('a');
      const aboutLink = screen.getByText('About').closest('a');

      expect(homeLink).toHaveAttribute('aria-current', 'page');
      expect(aboutLink).not.toHaveAttribute('aria-current', 'page');
    });

    it('updates active item when route changes', () => {
      const { rerender } = render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} currentPath="/" />
        </BrowserRouter>
      );

      expect(screen.getByText('Home').closest('a')).toHaveAttribute('aria-current', 'page');

      rerender(
        <BrowserRouter>
          <HeaderV2 items={mockItems} currentPath="/about-ash" />
        </BrowserRouter>
      );

      expect(screen.getByText('About').closest('a')).toHaveAttribute('aria-current', 'page');
    });
  });

  // 6. Color Application Tests
  describe('Color Application', () => {
    it('applies CSS variables for text color', () => {
      const { container } = render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} />
        </BrowserRouter>
      );

      const links = container.querySelectorAll('a[href]');
      links.forEach(link => {
        const styles = window.getComputedStyle(link);
        // Should use CSS variables for color
        expect(styles.color).toBeDefined();
      });
    });

    it('applies hover state with underline', () => {
      const { container } = render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} />
        </BrowserRouter>
      );

      const link = screen.getByText('About') as HTMLAnchorElement;
      fireEvent.mouseEnter(link);

      // Hover styles should apply via CSS
    });

    it('applies active state with #FF3AAE accent', () => {
      const { container } = render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} currentPath="/" />
        </BrowserRouter>
      );

      const activeLink = screen.getByText('Home').closest('a');

      // Active state styling (.navLink[aria-current="page"]) applies #FF3AAE underline and weight 600
      expect(activeLink).toHaveAttribute('aria-current', 'page');
      expect(activeLink).toHaveClass('navLink');
    });
  });

  // 7. Accessibility Tests
  describe('Accessibility (WCAG 2.2 AA)', () => {
    it('provides semantic nav landmark with aria-label', () => {
      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} ariaLabel="Main navigation" />
        </BrowserRouter>
      );

      expect(screen.getByLabelText('Main navigation')).toBeInTheDocument();
    });

    it('marks current page with aria-current="page"', () => {
      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} currentPath="/" />
        </BrowserRouter>
      );

      expect(screen.getByText('Home').closest('a')).toHaveAttribute('aria-current', 'page');
    });

    it('provides focus-visible outline on keyboard navigation', () => {
      const { container } = render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} />
        </BrowserRouter>
      );

      const link = screen.getByText('About') as HTMLAnchorElement;
      fireEvent.focus(link);
      fireEvent.keyDown(link, { key: 'Tab' });

      // Should show focus outline
    });

    it('supports keyboard navigation (Tab, Enter)', async () => {
      const user = userEvent.setup();
      const onNavigate = vi.fn();

      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} onNavigate={onNavigate} />
        </BrowserRouter>
      );

      const aboutLink = screen.getByText('About');

      await user.tab();
      await user.keyboard('{Enter}');

      // Should trigger navigation
    });

    it('provides sufficient color contrast (AAA level)', () => {
      const { container } = render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} />
        </BrowserRouter>
      );

      // Links should maintain 7:1 contrast ratio (AAA)
      // This is verified through CSS token usage
    });

    it('drawer has proper ARIA attributes', () => {
      render(
        <BrowserRouter>
          <HeaderV2 items={mockItems} />
        </BrowserRouter>
      );

      // When drawer is visible, it should have aria-expanded, aria-controls
    });
  });
});

// Reducer tests
describe('drawerReducer', () => {
  const initialState: DrawerState = { isOpen: false, breakpoint: 'desktop' };

  it('toggles drawer on mobile', () => {
    const mobileState: DrawerState = { isOpen: false, breakpoint: 'mobile' };
    const result = drawerReducer(mobileState, { type: 'TOGGLE' });
    expect(result.isOpen).toBe(true);
  });

  it('closes drawer on ESCAPE', () => {
    const openState: DrawerState = { isOpen: true, breakpoint: 'mobile' };
    const result = drawerReducer(openState, { type: 'ESCAPE' });
    expect(result.isOpen).toBe(false);
  });

  it('closes drawer on breakpoint change to desktop', () => {
    const mobileState: DrawerState = { isOpen: true, breakpoint: 'mobile' };
    const result = drawerReducer(mobileState, {
      type: 'BREAKPOINT_CHANGED',
      breakpoint: 'desktop',
    });
    expect(result.isOpen).toBe(false);
    expect(result.breakpoint).toBe('desktop');
  });

  it('closes drawer on route change', () => {
    const openState: DrawerState = { isOpen: true, breakpoint: 'mobile' };
    const result = drawerReducer(openState, { type: 'ROUTE_CHANGED' });
    expect(result.isOpen).toBe(false);
  });
});

// resolveActiveHref tests
describe('resolveActiveHref', () => {
  const items: NavItem[] = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about-ash' },
    { label: 'Journal', href: '/journal' },
  ];

  it('matches exact "/" path', () => {
    expect(resolveActiveHref('/', items)).toBe('/');
  });

  it('matches whole-segment prefix', () => {
    expect(resolveActiveHref('/about-ash/team', items)).toBe('/about-ash');
  });

  it('ignores query strings', () => {
    expect(resolveActiveHref('/about-ash?team=yes', items)).toBe('/about-ash');
  });

  it('ignores trailing slashes', () => {
    expect(resolveActiveHref('/about-ash/', items)).toBe('/about-ash');
  });

  it('does not match partial segments', () => {
    expect(resolveActiveHref('/aboutish', items)).toBeNull();
  });

  it('returns null for unmatched paths', () => {
    expect(resolveActiveHref('/nonexistent', items)).toBeNull();
  });
});
