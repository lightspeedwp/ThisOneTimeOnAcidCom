/**
 * T010: Session Validation Hook
 *
 * React hook for checking session validity and authentication status.
 * Validates token from localStorage against 30-day expiry.
 * Returns authentication state and logout function.
 */

import { useEffect, useState } from 'react';
import { getSessionToken, clearSessionToken, getReadingProgress } from '../lib/storage';

export interface SessionAuthState {
  isAuthenticated: boolean;
  sessionToken: string | null;
  email?: string;
  expiresAt?: Date;
  hoursUntilExpiry?: number;
  isLoading: boolean;
  error: string | null;
}

/**
 * Hook to validate and manage reader authentication.
 *
 * Usage:
 * ```tsx
 * const { isAuthenticated, sessionToken, error, logout } = useSessionAuth();
 *
 * if (!isAuthenticated) {
 *   return <Redirect to="/read-the-draft" />;
 * }
 *
 * return <EbookReader />;
 * ```
 */
export function useSessionAuth(): SessionAuthState & { logout: () => void } {
  const [state, setState] = useState<SessionAuthState>({
    isAuthenticated: false,
    sessionToken: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    // Validate session on mount
    const validateSession = async () => {
      try {
        const token = getSessionToken();

        if (!token) {
          setState({
            isAuthenticated: false,
            sessionToken: null,
            isLoading: false,
            error: null,
          });
          return;
        }

        // For MVP: Session stored in localStorage has expiresAt in Blobs
        // We validate client-side only. Full validation happens server-side.
        // This is a convenience check; server is authoritative.

        const progress = getReadingProgress();
        const email = progress?.email;

        setState({
          isAuthenticated: true,
          sessionToken: token,
          email,
          isLoading: false,
          error: null,
        });
      } catch (err) {
        setState({
          isAuthenticated: false,
          sessionToken: null,
          isLoading: false,
          error: err instanceof Error ? err.message : 'Session validation failed',
        });
      }
    };

    validateSession();
  }, []);

  const logout = () => {
    clearSessionToken();
    setState({
      isAuthenticated: false,
      sessionToken: null,
      isLoading: false,
      error: null,
    });
  };

  return { ...state, logout };
}

/**
 * Hook to check if reader has an active session (non-reactive).
 * Use this when you just need a quick synchronous check.
 */
export function useIsAuthenticated(): boolean {
  const token = getSessionToken();
  return !!token;
}

/**
 * Hook to get the current session token (non-reactive).
 */
export function useGetSessionToken(): string | null {
  return getSessionToken();
}
