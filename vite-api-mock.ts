/**
 * Vite API Mock for E2E Testing
 * Handles reader session endpoints locally for Playwright test execution.
 * This is NOT used in production — only for local/staging E2E validation.
 */

import { ViteDevServer } from 'vite';

const store = new Map<string, { code: string; email: string; timestamp: number }>();
const sessions = new Map<
  string,
  { email: string; sessionId: string; timestamp: number; expiresAt: number; deviceId: string }
>();

export function setupApiMockMiddleware(server: ViteDevServer) {
  server.middlewares.use((req, res, next) => {
    if (!req.url) return next();

    // Parse URL
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;

    if (!pathname.startsWith('/api/reader')) {
      return next();
    }

    // POST /api/reader/code-request
    if (pathname === '/api/reader/code-request' && req.method === 'POST') {
      let body = '';
      req.on('data', (chunk) => {
        body += chunk.toString();
      });
      req.on('end', () => {
        try {
          const { email } = JSON.parse(body);
          if (!email) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Email required' }));
            return;
          }

          // Generate mock verification code
          const code = '000000';
          store.set(email, { code, email, timestamp: Date.now() });

          // Return 202 Accepted (like real API)
          res.writeHead(202, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, message: 'Code sent' }));
        } catch (error) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Invalid request' }));
        }
      });
      return;
    }

    // POST /api/reader/verify
    if (pathname === '/api/reader/verify' && req.method === 'POST') {
      let body = '';
      req.on('data', (chunk) => {
        body += chunk.toString();
      });
      req.on('end', () => {
        try {
          const { email, code } = JSON.parse(body);
          if (!email || !code) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Email and code required' }));
            return;
          }

          const storedData = store.get(email);
          if (!storedData || storedData.code !== code) {
            res.writeHead(401, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Invalid code' }));
            return;
          }

          // Create session
          const sessionId = `sess_${Math.random().toString(36).substring(7)}`;
          const deviceId = `device_${Math.random().toString(36).substring(7)}`;
          const expiresAt = Date.now() + 30 * 24 * 60 * 60 * 1000; // 30 days

          sessions.set(sessionId, { email, sessionId, timestamp: Date.now(), expiresAt, deviceId });

          // Set session cookie
          res.setHeader(
            'Set-Cookie',
            `session=${sessionId}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${30 * 24 * 60 * 60}`
          );

          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, sessionId, deviceId }));
        } catch (error) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Invalid request' }));
        }
      });
      return;
    }

    // GET /api/reader/chapters/* (plural - used by ReaderAccessGate)
    // GET /api/reader/chapter/* (singular - legacy support)
    if ((pathname.startsWith('/api/reader/chapters/') || pathname.startsWith('/api/reader/chapter/')) && req.method === 'GET') {
      const chapterId = pathname.includes('/chapters/')
        ? pathname.split('/api/reader/chapters/')[1]
        : pathname.split('/api/reader/chapter/')[1];

      // Extract session cookie
      const cookies = (req.headers.cookie || '')
        .split(';')
        .reduce(
          (acc, cookie) => {
            const [key, value] = cookie.trim().split('=');
            acc[key] = value;
            return acc;
          },
          {} as Record<string, string>
        );

      const sessionId = cookies.session;
      const session = sessionId ? sessions.get(sessionId) : null;

      if (!session) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Unauthorized' }));
        return;
      }

      if (session.expiresAt < Date.now()) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Session expired' }));
        return;
      }

      // Update session activity
      session.timestamp = Date.now();

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          state: 'verified',
          chapter: {
            id: chapterId,
            title: `Chapter ${chapterId}`,
            content: `<p>This is mock content for chapter ${chapterId}. Full chapter content would be loaded from protected-content directory in production.</p>`,
          },
          sessionId,
        })
      );
      return;
    }

    // GET /api/reader/session/info
    if (pathname === '/api/reader/session/info' && req.method === 'GET') {
      const cookies = (req.headers.cookie || '')
        .split(';')
        .reduce(
          (acc, cookie) => {
            const [key, value] = cookie.trim().split('=');
            acc[key] = value;
            return acc;
          },
          {} as Record<string, string>
        );

      const sessionId = cookies.session;
      const session = sessionId ? sessions.get(sessionId) : null;

      if (!session) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Unauthorized' }));
        return;
      }

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          email: session.email,
          sessionId,
          expiresAt: session.expiresAt,
          createdAt: session.timestamp,
        })
      );
      return;
    }

    // POST /api/reader/session/logout
    if (pathname === '/api/reader/session/logout' && req.method === 'POST') {
      const cookies = (req.headers.cookie || '')
        .split(';')
        .reduce(
          (acc, cookie) => {
            const [key, value] = cookie.trim().split('=');
            acc[key] = value;
            return acc;
          },
          {} as Record<string, string>
        );

      const sessionId = cookies.session;
      if (sessionId) {
        sessions.delete(sessionId);
      }

      res.setHeader('Set-Cookie', `session=; HttpOnly; Path=/; Max-Age=0`);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true }));
      return;
    }

    // Default 404 for unhandled /api/reader/* requests
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
  });
}
