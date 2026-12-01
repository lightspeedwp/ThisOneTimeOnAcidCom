import { createHash, timingSafeEqual } from "crypto";
import type { ErrorResponse } from "./types";

/**
 * Authentication middleware for media library endpoints
 *
 * Phase 1: Simple API key validation (admin-only)
 * Phase 2+: Enhanced with Netlify Identity, role-based access, session tokens
 *
 * Usage:
 *   const { authenticated, user, error } = await validateRequest(req);
 *   if (!authenticated) {
 *     return new Response(JSON.stringify(error), { status: 401 });
 *   }
 */

export interface AuthUser {
  id: string; // User ID or API key identifier
  role: "admin" | "editor" | "viewer"; // Role for future RBAC
  scope: string[]; // Allowed operations: ["media:upload", "media:delete", etc.]
}

export interface AuthResult {
  authenticated: boolean;
  user?: AuthUser;
  error?: ErrorResponse;
}

/**
 * Phase 1: Validate request with API key
 *
 * Expected header: Authorization: Bearer <api-key>
 * API key format: toa_media_<random>
 *
 * Phase 1 is admin-only: anyone with valid API key can upload/delete.
 * Phase 2+ will add role-based access control via Netlify Identity.
 */
export async function validateRequest(req: Request): Promise<AuthResult> {
  const authHeader = req.headers.get("authorization");

  if (!authHeader) {
    return {
      authenticated: false,
      error: {
        error: "Unauthorized",
        message: "Missing Authorization header",
      },
    };
  }

  // Parse "Bearer <token>" format
  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    return {
      authenticated: false,
      error: {
        error: "Unauthorized",
        message: "Invalid Authorization header format (expected: Bearer <token>)",
      },
    };
  }

  // Phase 1: Validate API key format and presence
  // API key is stored in environment variable: NETLIFY_MEDIA_API_KEY
  const validApiKey = process.env.NETLIFY_MEDIA_API_KEY;

  if (!validApiKey) {
    console.error("NETLIFY_MEDIA_API_KEY not configured in environment");
    return {
      authenticated: false,
      error: {
        error: "Internal Server Error",
        message: "Authentication service not configured",
      },
    };
  }

  // Compare tokens using timing-safe comparison to prevent timing attacks
  const isValid = constantTimeCompare(token, validApiKey);

  if (!isValid) {
    return {
      authenticated: false,
      error: {
        error: "Unauthorized",
        message: "Invalid API key",
      },
    };
  }

  // Authentication successful
  // Phase 1: All authenticated users are admin (full access)
  // Phase 2+: Decode token to get role and scope from Netlify Identity claims
  return {
    authenticated: true,
    user: {
      id: "api-key-admin", // Phase 1 identifier
      role: "admin", // Phase 1: all users are admin
      scope: ["media:upload", "media:get", "media:delete", "media:retire"],
    },
  };
}

/**
 * Phase 1: Check if user has required permission
 *
 * Permissions:
 *   - "media:upload": POST /api/media/upload
 *   - "media:get": GET /api/media/{id}
 *   - "media:retire": soft-delete (move to retired state)
 *   - "media:delete": hard-delete (admin-only)
 */
export function hasPermission(user: AuthUser | undefined, permission: string): boolean {
  if (!user) {
    return false;
  }

  // Phase 1: Admins have all permissions
  if (user.role === "admin") {
    return true;
  }

  // Phase 2+: Check scope array
  return user.scope.includes(permission);
}

/**
 * Constant-time string comparison to prevent timing attacks
 *
 * Uses Node.js crypto.timingSafeEqual on SHA-256 digests of equal length.
 * Returns true if strings are equal, false otherwise.
 *
 * Usage: constantTimeCompare(userProvidedToken, storedSecret)
 */
function constantTimeCompare(a: string, b: string): boolean {
  // Hash both strings to equal-length buffers, then compare safely
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

/**
 * Phase 1 notes:
 *
 * API key management:
 * - Single API key stored in NETLIFY_MEDIA_API_KEY environment variable
 * - Set via Netlify UI: Site settings → Build & deploy → Environment
 * - In development: set in .env.local (git-ignored)
 *
 * Phase 2+ enhancements planned:
 * - Netlify Identity integration (OAuth, email/password)
 * - Role-based access control (admin/editor/viewer)
 * - Per-user API keys with expiration
 * - Audit logging of authentication events
 * - Rate limiting by user/API key
 * - Support for service-to-service authentication (JWT)
 */
