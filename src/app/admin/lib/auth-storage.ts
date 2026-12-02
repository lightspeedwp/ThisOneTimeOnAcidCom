/**
 * Bearer token storage utility — T011: Implement Bearer token storage in localStorage with security review
 *
 * SECURITY CONSIDERATIONS:
 * - localStorage is accessible to any script on the same origin
 * - Tokens are vulnerable to XSS attacks but reasonable for SPAs with CSP headers
 * - Tokens are NOT cleared on browser close (persistent across sessions)
 * - Consider adding token expiry validation on retrieval
 * - Use httpOnly cookies for truly sensitive tokens (requires server support)
 *
 * CURRENT IMPLEMENTATION:
 * - Stores bearer token in a namespaced localStorage key
 * - Provides read/write/clear operations
 * - Validates token format before storage
 * - No automatic expiry handling (leave to API response code)
 */

const AUTH_STORAGE_KEY = 'toa:media:auth:token';
const TOKEN_PATTERN = /^[A-Za-z0-9\-._~+/]+=*$/;

export interface TokenStorageResult {
  success: boolean;
  error?: string;
}

export interface TokenRetrievalResult {
  token: string | null;
  error?: string;
}

/**
 * Store bearer token in localStorage
 * @param token - Bearer token from authentication endpoint
 * @returns Object with success flag and optional error message
 */
export function storeToken(token: string): TokenStorageResult {
  try {
    // Validate token format (basic check for valid base64/JWT-like strings)
    if (!token || typeof token !== 'string') {
      return { success: false, error: 'Token must be a non-empty string' };
    }

    if (!TOKEN_PATTERN.test(token)) {
      return { success: false, error: 'Token contains invalid characters' };
    }

    // Set a reasonable upper bound for token length (most tokens are < 1KB)
    if (token.length > 10000) {
      return { success: false, error: 'Token exceeds maximum length' };
    }

    localStorage.setItem(AUTH_STORAGE_KEY, token);
    return { success: true };
  } catch (error) {
    // Handle quota exceeded or other storage errors
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to store token',
    };
  }
}

/**
 * Retrieve bearer token from localStorage
 * @returns Object with token (or null if not found) and optional error
 */
export function getToken(): TokenRetrievalResult {
  try {
    const token = localStorage.getItem(AUTH_STORAGE_KEY);
    return { token };
  } catch (error) {
    return {
      token: null,
      error: error instanceof Error ? error.message : 'Failed to retrieve token',
    };
  }
}

/**
 * Clear bearer token from localStorage (logout)
 * @returns Object with success flag and optional error
 */
export function clearToken(): TokenStorageResult {
  try {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to clear token',
    };
  }
}

/**
 * Check if a valid token exists in storage
 * @returns true if token exists and is non-empty
 */
export function hasToken(): boolean {
  try {
    const token = localStorage.getItem(AUTH_STORAGE_KEY);
    return Boolean(token && token.length > 0);
  } catch {
    return false;
  }
}
