/**
 * Bearer token storage with XSS risk awareness.
 * Phase 2: localStorage (review Phase 3 for HTTP-only cookies)
 * Note: CSP must be tight to mitigate XSS exposure.
 */

const TOKEN_KEY = 'media_admin_bearer_token';

export const tokenStore = {
  set(token: string): void {
    try {
      localStorage.setItem(TOKEN_KEY, token);
    } catch (error) {
      console.error('Failed to store token:', error);
      throw new Error('Token storage unavailable');
    }
  },

  get(): string | null {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch (error) {
      console.error('Failed to retrieve token:', error);
      return null;
    }
  },

  clear(): void {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch (error) {
      console.error('Failed to clear token:', error);
    }
  },

  exists(): boolean {
    return this.get() !== null;
  },
};
