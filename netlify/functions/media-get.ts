import type { Context } from "@netlify/functions";
import { initMediaStore, getAsset } from "../lib/media/blobs-adapter";
import { validateRequest, hasPermission } from "../lib/media/auth";
import type { ErrorResponse, SuccessResponse } from "../lib/media/types";

/**
 * GET /api/media/{assetId}
 * Retrieve an asset from the media library
 *
 * URL parameters:
 *   - assetId: UUID of the asset
 *
 * Query parameters:
 *   - format: "metadata" | "binary" (default: binary)
 *
 * Response:
 *   200 OK: asset binary with Cache-Control headers
 *   304 Not Modified: ETag match (if-none-match header)
 *   400 Bad Request: missing asset ID
 *   404 Not Found: asset not found
 *   500 Internal Server Error: storage failure
 */
export default async (req: Request, context: Context) => {
  if (req.method !== "GET") {
    const err: ErrorResponse = { error: "Method not allowed", message: "" };
    return new Response(JSON.stringify(err), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    // Authenticate request (T005)
    const auth = await validateRequest(req);

    if (!auth.authenticated) {
      return new Response(JSON.stringify(auth.error), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Check permission: media:get
    if (!hasPermission(auth.user, "media:get")) {
      const err: ErrorResponse = {
        error: "Forbidden",
        message: "User does not have permission to retrieve media",
      };
      return new Response(JSON.stringify(err), {
        status: 403,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Extract assetId from URL path: /api/media/{assetId}
    const url = new URL(req.url);
    const pathSegments = url.pathname.split("/");
    const assetId = pathSegments[pathSegments.length - 1];

    if (!assetId || assetId === "media") {
      const err: ErrorResponse = {
        error: "Bad Request",
        message: "Asset ID required in path: /api/media/{assetId}",
      };
      return new Response(JSON.stringify(err), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Parse query parameters
    const responseFormat = url.searchParams.get("format") || "binary"; // "binary" or "metadata"
    const ifNoneMatch = req.headers.get("if-none-match");

    // Retrieve asset from Blobs (T002 adapter)
    const store = initMediaStore();
    const result = await getAsset(store, assetId);

    if (!result) {
      const err: ErrorResponse = {
        error: "Not Found",
        message: `Asset ${assetId} not found`,
      };
      return new Response(JSON.stringify(err), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    // ETag check for conditional requests
    if (ifNoneMatch && ifNoneMatch === result.etag) {
      return new Response(null, {
        status: 304,
        headers: {
          ETag: result.etag,
          "Cache-Control": "private, no-cache",
        },
      });
    }

    // Return based on requested format
    if (responseFormat === "metadata") {
      // Return metadata only (JSON)
      const response: SuccessResponse = {
        success: true,
        data: {
          asset_id: assetId,
          metadata: result.metadata,
          etag: result.etag,
        },
        timestamp: new Date().toISOString(),
      };

      return new Response(JSON.stringify(response), {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ETag: result.etag,
          "Cache-Control": "private, no-cache",
        },
      });
    }

    // Default: return binary asset
    const contentType =
      (result.metadata?.format as string) || "application/octet-stream";

    return new Response(result.data, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Length": result.data.byteLength.toString(),
        ETag: result.etag,
        "Cache-Control": "private, no-cache",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (error) {
    console.error("Media get error:", error);
    const err: ErrorResponse = {
      error: "Internal Server Error",
      message: error instanceof Error ? error.message : String(error),
    };
    return new Response(JSON.stringify(err), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
