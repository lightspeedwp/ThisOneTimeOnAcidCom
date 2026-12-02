/**
 * AdminLayout component with sidebar and header.
 * Phase 2a T010: Admin layout component (sidebar, header, logout)
 */

import React, { ReactNode } from 'react';
import { tokenStore } from '../services/tokenStore';

interface AdminLayoutProps {
  children: ReactNode;
  currentPage?: 'dashboard' | 'upload' | 'assets' | 'settings';
  onLogout?: () => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  children,
  currentPage = 'dashboard',
  onLogout,
}) => {
  const handleLogout = () => {
    tokenStore.clear();
    if (onLogout) {
      onLogout();
    } else {
      window.location.href = '/';
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Skip to main content link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:left-0 focus:z-50 focus:p-4 focus:bg-blue-600 focus:text-white focus:rounded"
      >
        Skip to main content
      </a>

      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-sm border-r border-gray-200">
        <div className="p-6">
          <h1 className="text-xl font-bold text-gray-900">Media Admin</h1>
          <p className="text-sm text-gray-600 mt-1">Phase 2 Setup</p>
        </div>

        <nav className="mt-6 px-3 space-y-2">
          <a
            href="#dashboard"
            className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              currentPage === 'dashboard'
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Dashboard
          </a>
          <a
            href="#upload"
            className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              currentPage === 'upload'
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Upload Asset
          </a>
          <a
            href="#assets"
            className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              currentPage === 'assets'
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Browse Assets
          </a>
          <a
            href="#settings"
            className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              currentPage === 'settings'
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Settings
          </a>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-6 w-64 border-t border-gray-200 bg-white">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            aria-label="Logout"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              {currentPage === 'dashboard' && 'Dashboard'}
              {currentPage === 'upload' && 'Upload New Asset'}
              {currentPage === 'assets' && 'Browse Assets'}
              {currentPage === 'settings' && 'Settings'}
            </h2>
            <div className="text-sm text-gray-600">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-medium">
                Admin
              </span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div id="main-content" className="flex-1 overflow-auto p-6" tabIndex={-1}>
          {children}
        </div>
      </main>
    </div>
  );
};
