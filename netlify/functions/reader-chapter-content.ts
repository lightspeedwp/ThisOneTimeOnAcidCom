/**
 * @fileoverview Reader chapter content delivery API
 * RA-T048: Chapter Content API
 * Spec: Phase 6 Content Delivery
 *
 * GET /api/reader/chapters/{chapterId}/content
 * - Returns chapter content (HTML/Markdown) with metadata
 * - Requires valid reader session cookie
 * - Validates chapter approval status before delivery
 * - Includes Cache-Control headers for client caching
 */

import { Context } from '@netlify/functions';
import { createJsonResponse, createErrorResponse } from '../lib/reader-access/responses';
import { authenticateRequest } from '../lib/reader-access/session-middleware';
import { EditionReader } from '../lib/reader-access/edition';


// In-memory chapter content store (in production, fetch from CMS/database)
const CHAPTER_CONTENT: Record<string, { html: string; markdown: string }> = {
  'ch-01-part-1': {
    html: '<h1>Part 1: Early Life</h1><p>Content from approved chapter available to verified readers.</p>',
    markdown: '# Part 1: Early Life\n\nContent from approved chapter available to verified readers.',
  },
  'ch-02-part-2': {
    html: '<h1>Part 2: Carefree 20s</h1><p>Content from approved chapter available to verified readers.</p>',
    markdown: '# Part 2: Carefree 20s\n\nContent from approved chapter available to verified readers.',
  },
  'ch-03-part-3': {
    html: '<h1>Part 3: Nomadic Life</h1><p>Content from approved chapter available to verified readers.</p>',
    markdown: '# Part 3: Nomadic Life\n\nContent from approved chapter available to verified readers.',
  },
  'ch-04-part-4': {
    html: '<h1>Part 4: Re-emergence</h1><p>Content from approved chapter available to verified readers.</p>',
    markdown: '# Part 4: Re-emergence\n\nContent from approved chapter available to verified readers.',
  },
};

export default async (req: Request, context: Context) => {
  if (req.method !== 'GET') {
    return createErrorResponse('Method not allowed', 405);
  }

  try {
    // Extract chapterId from URL path
    const url = new URL(req.url);
    const pathParts = url.pathname.split('/');

    // Extract from path: /api/reader/chapters/{chapterId}/content
    let chapterId = pathParts[pathParts.length - 2];

    // Fallback to query param for backward compatibility
    if (!chapterId) {
      chapterId = url.searchParams.get('chapterId');
    }

    if (!chapterId) {
      return createErrorResponse('Chapter ID required', 400);
    }

    // Verify reader session (sessionToken cookie → hashed-token index)
    const auth = await authenticateRequest(req);
    if (!auth.isValid) {
      const response = createErrorResponse('Unauthorized: Invalid session', auth.statusCode);
      response.headers.set('Set-Cookie', auth.setCookie);
      return response;
    }
    const { session } = auth;

    // Get chapter metadata
    const edition = new EditionReader();
    const chapter = edition.getChapter(chapterId);
    if (!chapter) {
      return createErrorResponse('Chapter not found', 404);
    }

    // Check chapter approval status
    if (!chapter.approved) {
      return createErrorResponse('Content unavailable', 403);
    }

    // Get chapter content (default to markdown)
    const contentType = url.searchParams.get('format') as string || 'markdown';
    const content = CHAPTER_CONTENT[chapterId]?.[contentType === 'html' ? 'html' : 'markdown'];

    if (!content) {
      return createErrorResponse('Chapter content not found', 404);
    }

    // Build response
    const expiresAt = new Date(session.expiresAt).toISOString();
    const response = {
      state: 'verified' as const,
      chapterId,
      content,
      expiresAt,
      metadata: {
        title: chapter.title,
        wordCount: chapter.wordCount || 0,
        estimatedReadTime: chapter.estimatedReadTime || 0,
        version: edition.getCurrentVersion(chapterId),
      },
    };

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'private, max-age=3600',
        'Set-Cookie': auth.setCookie,
      },
    });
  } catch (error) {
    console.error('Chapter content delivery error:', error);
    return createErrorResponse('Internal server error', 500);
  }
};
