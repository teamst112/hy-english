import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProd = process.env.NODE_ENV === 'production';
const PORT = isProd ? Number(process.env.PORT) || 3000 : 3000;
const VALID_BLOCK_IDS = new Set([
  'review',
  'listening_dictation',
  'shadowing',
  'grammar_vocab',
  'speaking',
]);

interface SanitizedProgressState {
  completedDays: number[];
  inProgressDays: number[];
  lastVisitedDay: number | null;
  dailyChecklists: Record<number, string[]>;
  updatedAt: string;
}

function sanitizeDayArray(input: unknown): number[] {
  if (!Array.isArray(input)) {
    return [];
  }
  const unique = new Set<number>();
  for (const val of input) {
    if (typeof val === 'number' && Number.isInteger(val) && val >= 1 && val <= 180) {
      unique.add(val);
    }
  }
  return Array.from(unique).sort((a, b) => a - b);
}

function extractBlockArray(value: unknown): string[] {
  const rawItems = Array.isArray(value)
    ? value
    : value && typeof value === 'object'
    ? Object.values(value as Record<string, unknown>)
    : [];

  return Array.from(
    new Set(
      rawItems.filter(
        (item): item is string =>
          typeof item === 'string' && VALID_BLOCK_IDS.has(item)
      )
    )
  );
}

function sanitizeChecklists(input: unknown): Record<number, string[]> {
  if (!input || typeof input !== 'object') {
    return {};
  }
  const result: Record<number, string[]> = {};

  if (Array.isArray(input)) {
    input.forEach((value, index) => {
      if (index >= 1 && index <= 180) {
        const cleanBlocks = extractBlockArray(value);
        if (cleanBlocks.length > 0) {
          result[index] = cleanBlocks;
        }
      }
    });
    return result;
  }

  for (const [key, value] of Object.entries(input)) {
    const normalizedKey = key.startsWith('day_') ? key.slice(4) : key;
    const day = Number(normalizedKey);
    if (Number.isInteger(day) && day >= 1 && day <= 180) {
      const cleanBlocks = extractBlockArray(value);
      if (cleanBlocks.length > 0) {
        result[day] = cleanBlocks;
      }
    }
  }
  return result;
}

function serializeForFirebase(state: SanitizedProgressState): Record<string, unknown> {
  const encodedChecklists: Record<string, string[]> = {};
  for (const [dayKey, blocks] of Object.entries(state.dailyChecklists)) {
    if (blocks.length > 0) {
      encodedChecklists[`day_${dayKey}`] = blocks;
    }
  }
  return {
    completedDays: state.completedDays,
    inProgressDays: state.inProgressDays,
    lastVisitedDay: state.lastVisitedDay,
    dailyChecklists: encodedChecklists,
    updatedAt: state.updatedAt,
  };
}

function sanitizeProgressPayload(input: unknown): SanitizedProgressState | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return null;
  }
  const raw = input as Record<string, unknown>;
  const completedDays = sanitizeDayArray(raw.completedDays);
  const completedSet = new Set(completedDays);
  const inProgressDays = sanitizeDayArray(raw.inProgressDays).filter(
    (day) => !completedSet.has(day)
  );
  const lastVisitedDay =
    typeof raw.lastVisitedDay === 'number' &&
    Number.isInteger(raw.lastVisitedDay) &&
    raw.lastVisitedDay >= 1 &&
    raw.lastVisitedDay <= 180
      ? raw.lastVisitedDay
      : null;

  let updatedAt = new Date().toISOString();
  if (typeof raw.updatedAt === 'string') {
    const parsedTime = Date.parse(raw.updatedAt);
    if (!Number.isNaN(parsedTime)) {
      updatedAt = new Date(parsedTime).toISOString();
    }
  }

  return {
    completedDays,
    inProgressDays,
    lastVisitedDay,
    dailyChecklists: sanitizeChecklists(raw.dailyChecklists),
    updatedAt,
  };
}

function resolveFirebaseEndpoint(): string | null {
  const rawUrl = (process.env.FIREBASE_RTDB_URL ?? '').trim();
  const rawPath = (process.env.FIREBASE_RTDB_PATH ?? '').trim();
  if (!rawUrl || !rawPath) {
    return null;
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(rawUrl);
  } catch {
    return null;
  }

  if (parsedUrl.protocol !== 'https:') {
    return null;
  }

  const host = parsedUrl.hostname.toLowerCase();
  const isAllowedFirebaseHost =
    host.endsWith('.firebaseio.com') || host.endsWith('.firebasedatabase.app');
  if (!isAllowedFirebaseHost) {
    return null;
  }

  const cleanPath = rawPath.replace(/^\/+|\/+$/g, '');
  if (!/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/.test(cleanPath)) {
    return null;
  }

  return `${parsedUrl.origin}/${cleanPath}/progress.json`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/progress', async (_req: Request, res: Response) => {
    const endpoint = resolveFirebaseEndpoint();
    if (!endpoint) {
      res.status(200).json({ configured: false, progress: null });
      return;
    }

    try {
      const upstream = await fetch(endpoint, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(8000),
      });

      if (!upstream.ok) {
        res.status(502).json({
          configured: true,
          error: `Firebase read failed with status ${upstream.status}`,
        });
        return;
      }

      const data: unknown = await upstream.json();
      if (data === null) {
        res.status(200).json({ configured: true, progress: null });
        return;
      }

      const sanitized = sanitizeProgressPayload(data);
      res.status(200).json({ configured: true, progress: sanitized });
    } catch {
      res.status(502).json({
        configured: true,
        error: 'Unable to reach Firebase database.',
      });
    }
  });

  app.put('/api/progress', async (req: Request, res: Response) => {
    const endpoint = resolveFirebaseEndpoint();
    if (!endpoint) {
      res.status(503).json({
        configured: false,
        error: 'Firebase database secrets are not configured on the server.',
      });
      return;
    }

    const sanitized = sanitizeProgressPayload(req.body);
    if (!sanitized) {
      res.status(400).json({
        configured: true,
        error: 'Invalid progress payload.',
      });
      return;
    }

    try {
      const upstream = await fetch(endpoint, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(serializeForFirebase(sanitized)),
        signal: AbortSignal.timeout(8000),
      });

      if (!upstream.ok) {
        res.status(502).json({
          configured: true,
          error: `Firebase write failed with status ${upstream.status}`,
        });
        return;
      }

      res.status(200).json({ configured: true, progress: sanitized });
    } catch {
      res.status(502).json({
        configured: true,
        error: 'Unable to save progress to Firebase database.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*path}', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
