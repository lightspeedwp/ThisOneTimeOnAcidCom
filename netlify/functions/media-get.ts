import type { Context } from "@netlify/functions";
import { getStore } from "@netlify/blobs";

/**
 * GET /api/media/{assetId}
 * Retrieve an asset from the media library
 *
 * Phase 1: Return asset from Blobs with metadata
 * Validate authentication, check cache headers, stream response
 *
 * URL parameters:
 *   - assetId: UUID of the asset
 *
 * Query parameters:
 *   - format: "metadata" | "binary" (default: binary)
 *
 * Response:
 *   200 OK: asset binary with Cache-Control headers
 *   304 Not Modified: ETag match
 *   401 Unauthorized: auth failure
 *   404 Not Found: asset not found
 *   500 Internal Server Error: storage failure
 */
export default async (req: Request, context: Context) => {
  if (req.method !== "GET") {
    return new Response("Method not allowed", { status: 405 });
  }

  // Extract assetId from URL path: /api/media/{assetId}
  const url = new URL(req.url);
  const pathSegments = url.pathname.split("/");
  const assetId = pathSegments[pathSegments.length - 1];

  if (!assetId) {
    return new Response(
      JSON.stringify({ error: "Asset ID required" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    // TODO: T002 - Implement Blobs adapter initialization
    // TODO: T005 - Implement authentication check
    // TODO: T004 - Retrieve asset and metadata from Blobs
    // TODO: T006 - Validate catalogue entry and lifecycle status
    // TODO: T007 - Write contract test for this endpoint

    return new Response(
      JSON.stringify({
        error: "Phase 1 implementation in progress",
        task: "T004: Implement asset retrieval endpoint",
        assetId,
      }),
      { status: 501, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Media get error:", error);
    return new Response(
      JSON.stringify({
        error: "Internal server error",
        message: error instanceof Error ? error.message : String(error),
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};
