/**
 * MediaAdmin page - entry point for media library admin dashboard.
 * Phase 2a T010: Admin layout component integration
 * Routes to upload, browse, and manage media assets.
 */

import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../components/AdminLayout';
import { tokenStore } from '../services/tokenStore';

type AdminPage = 'dashboard' | 'upload' | 'assets' | 'settings';

export const MediaAdmin: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<AdminPage>('dashboard');
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check authentication on mount
    const token = tokenStore.get();
    if (token) {
      setAuthenticated(true);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    // Handle navigation hash changes
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) as AdminPage;
      const validPages: AdminPage[] = ['dashboard', 'upload', 'assets', 'settings'];
      if (validPages.includes(hash)) {
        setCurrentPage(hash);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Sync current hash on mount
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleLogout = () => {
    setAuthenticated(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center max-w-md w-full px-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Media Admin Authentication Required
          </h1>
          <p className="text-gray-600 mb-6">
            Please provide your Bearer token to access the media library admin
            interface.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              Phase 2a: Setup infrastructure - Bearer token authentication ready
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AdminLayout
      currentPage={currentPage}
      onLogout={handleLogout}
    >
      <div className="space-y-6">
        {currentPage === 'dashboard' && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Dashboard
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <p className="text-sm text-gray-600">Phase</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">2a</p>
                <p className="text-xs text-gray-500 mt-1">
                  Setup Infrastructure
                </p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <p className="text-sm text-gray-600">Status</p>
                <p className="text-2xl font-bold text-green-600 mt-2">Ready</p>
                <p className="text-xs text-gray-500 mt-1">
                  Admin interface initialized
                </p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <p className="text-sm text-gray-600">Auth</p>
                <p className="text-2xl font-bold text-blue-600 mt-2">✓</p>
                <p className="text-xs text-gray-500 mt-1">Bearer token active</p>
              </div>
            </div>

            <div className="mt-8 bg-white rounded-lg shadow p-6">
              <h4 className="font-semibold text-gray-900 mb-4">
                Phase 2a Completed
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ T008: React admin component structure</li>
                <li>✓ T009: Form state management (react-hook-form + Zod)</li>
                <li>✓ T010: Admin layout component with sidebar/header</li>
                <li>✓ T011: Bearer token storage (localStorage)</li>
                <li>✓ T012: API client for Phase 1 endpoints</li>
              </ul>
            </div>
          </div>
        )}

        {currentPage === 'upload' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Upload Asset
            </h3>
            <p className="text-gray-600">
              Phase 2b implementation: AssetUploadForm component coming next
            </p>
          </div>
        )}

        {currentPage === 'assets' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Browse Assets
            </h3>
            <p className="text-gray-600">
              Phase 2c implementation: AssetBrowser component coming next
            </p>
          </div>
        )}

        {currentPage === 'settings' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Settings
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Bearer Token
                </label>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 px-3 py-2 bg-gray-100 rounded border border-gray-300 text-sm text-gray-600">
                    Token stored in localStorage
                  </div>
                  <button className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700">
                    Change
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default MediaAdmin;
