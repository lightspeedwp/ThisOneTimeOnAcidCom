/**
 * Admin layout component — T010: Create admin layout component (sidebar, header with logout)
 *
 * Provides the main layout structure for the admin interface:
 * - Header with user menu and logout
 * - Sidebar navigation (placeholder for Phase 2b/2c)
 * - Main content area
 * - Responsive design with Radix UI
 */

import { ReactNode, useState } from 'react';
import { List, SignOut } from '@phosphor-icons/react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@radix-ui/react-dropdown-menu';
import { Button } from '@/app/components/ui/button';
import { clearToken } from '../lib/auth-storage';
import styles from './AdminLayout.module.css';

interface AdminLayoutProps {
  children: ReactNode;
  title?: string;
  onLogout?: () => void;
}

export function AdminLayout({
  children,
  title = 'Media Library Admin',
  onLogout,
}: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    clearToken();
    if (onLogout) {
      onLogout();
    }
    // Redirect to login (Phase 2b implementation)
    window.location.href = '/admin/login';
  };

  return (
    <div className={styles.layoutContainer}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.headerLeft}>
            <button
              className={styles.sidebarToggle}
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
            >
              <List size={24} weight="regular" />
            </button>
            <h1 className={styles.title}>{title}</h1>
          </div>

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                Menu
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className={styles.dropdownMenu}>
              <DropdownMenuItem onSelect={handleLogout}>
                <SignOut size={16} weight="regular" className={styles.menuIcon} />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <div className={styles.mainContainer}>
        {/* Sidebar (placeholder for Phase 2b navigation) */}
        {sidebarOpen && (
          <aside className={styles.sidebar}>
            <nav className={styles.sidebarNav}>
              <div className={styles.navPlaceholder}>
                Navigation items coming in Phase 2b
              </div>
            </nav>
          </aside>
        )}

        {/* Main content area */}
        <main className={styles.mainContent}>{children}</main>
      </div>
    </div>
  );
}
