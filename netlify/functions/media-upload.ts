import type { Context } from "@netlify/functions";
import { v4 as uuidv4 } from "uuid";
import { createHash } from "crypto";
import { initMediaStore, storeAsset, validateAsset } from "../lib/media/blobs-adapter";
import { validateRequest, hasPermission } from "../lib/media/auth";
import type { Asset, ErrorResponse, SuccessResponse } from "../lib/media/types";

/**
 * POST /api/media/upload
 * Upload an asset to the media library
 *
 * Request body (multipart/form-data):
 *   - file: binary asset (required)
 *   - asset_id: UUID (optional; generated if not provided)
 *   - format: string (mime type, e.g. "image/jpeg", required)
 *   - alt_text: string (required, for accessibility FR-006)
 *   - provenance: "toa-original" (optional, defaults to "toa-original")
 *
 * Response:
 *   201 Created: { asset_id, storage_ref, content_hash }
 *   400 Bad Request: validation failure (missing field, invalid format)
 *   409 Conflict: duplicate asset (same content_hash already exists)
 *   500 Internal Server Error: storage failure
 */
export default async (req: Request, context: Context) => {
  if (req.method !== "POST") {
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

    // Check permission: media:upload
    if (!hasPermission(auth.user, "media:upload")) {
      const err: ErrorResponse = {
        error: "Forbidden",
        message: "User does not have permission to upload media",
      };
      return new Response(JSON.stringify(err), {
        status: 403,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Parse multipart/form-data
    const formData = await req.formData();

    // Extract file (required)
    const fileField = formData.get("file");
    if (!fileField || !(fileField instanceof File)) {
      const err: ErrorResponse = {
        error: "Bad Request",
        message: "Missing required field: file (multipart/form-data)",
      };
      return new Response(JSON.stringify(err), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Extract metadata fields (required or with defaults)
    const assetId = (formData.get("asset_id") as string) || uuidv4();
    const format = formData.get("format") as string | null;
    const altText = formData.get("alt_text") as string | null;
    const provenance = (formData.get("provenance") as string) || "toa-original";

    // Validate required fields
    if (!format) {
      const err: ErrorResponse = {
        error: "Bad Request",
        message: "Missing required field: format (e.g., 'image/jpeg')",
      };
      return new Response(JSON.stringify(err), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (!altText) {
      const err: ErrorResponse = {
        error: "Bad Request",
        message: "Missing required field: alt_text (for WCAG 2.2 AA accessibility)",
      };
      return new Response(JSON.stringify(err), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Compute content hash (SHA-256) for duplicate detection (FR-003)
    const fileBuffer = await fileField.arrayBuffer();
    const contentHash = createHash("sha256")
      .update(Buffer.from(fileBuffer))
      .digest("hex");

    // Create Asset object
    const now = new Date().toISOString();
    const asset: Asset = {
      asset_id: assetId,
      name: fileField.name || "unnamed",
      format,
      content_hash: contentHash,
      size_bytes: fileField.size,
      dimensions: null, // TODO: T003 - Parse image dimensions from binary
      lifecycle_status: "draft",
      storage_ref: "", // Set after successful storage
      provenance: provenance as "toa-original" | "inherited-ashshaw" | "unknown",
      rights_status: {},
      accessibility: {
        alt_text: altText,
      },
      created_at: now,
      updated_at: now,
    };

    // Validate asset against catalogue schema (T006 integration)
    const validationResults = await validateAsset(asset, fileBuffer);
    const failedValidations = validationResults.filter(
      (r) =>
        r.status === "failed" &&
        (r.severity === "critical" || r.severity === "high")
    );

    if (failedValidations.length > 0) {
      const err: ErrorResponse = {
        error: "Validation Failed",
        message: `Asset failed validation: ${failedValidations.map((v) => v.message).join("; ")}`,
        details: { validation_errors: failedValidations },
      };
      return new Response(JSON.stringify(err), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Store asset in Blobs (T002 adapter)
    const store = initMediaStore();
    let storageRef: string;

    try {
      const { storage_ref } = await storeAsset(store, asset, fileBuffer);
      storageRef = storage_ref;
    } catch (error) {
      if (error instanceof Error && error.message.includes("already exists")) {
        // Duplicate detected by content_hash (FR-003)
        const err: ErrorResponse = {
          error: "Conflict",
          message: `Duplicate asset detected: content_hash ${contentHash} already exists`,
          code: "DUPLICATE_ASSET",
        };
        return new Response(JSON.stringify(err), {
          status: 409,
          headers: { "Content-Type": "application/json" },
        });
      }

      throw error; // Re-throw other errors
    }

    // Success: return 201 Created
    const response: SuccessResponse = {
      success: true,
      data: {
        asset_id: assetId,
        storage_ref: storageRef,
        content_hash: contentHash,
      },
      timestamp: now,
    };

    return new Response(JSON.stringify(response), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Media upload error:", error);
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
