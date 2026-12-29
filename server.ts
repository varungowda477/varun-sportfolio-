import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { buildPlaceholderResumePdf } from './server/resumePdf.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Safe, confined data storage directory for contact form submissions.
const DEFAULT_DATA_DIR = path.resolve(__dirname, 'data');
const DATA_DIR = process.env.CONTACT_STORE_DIR
  ? path.resolve(process.env.CONTACT_STORE_DIR)
  : DEFAULT_DATA_DIR;
const MESSAGES_FILE = path.resolve(DATA_DIR, 'contact-messages.json');

if (!MESSAGES_FILE.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid contact store file path configuration.');
}

const PUBLIC_DIR = path.resolve(__dirname, 'public');
const CUSTOM_RESUME_PATH = path.resolve(PUBLIC_DIR, 'resume.pdf');

interface ContactMessageRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

interface ValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipBuckets = new Map<string, number[]>();
let writeChain: Promise<void> = Promise.resolve();

function sanitizeSingleLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
}

function sanitizeMultiline(value: string): string {
  return value
    .replace(/\r\n/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  // Periodic cleanup to keep memory bounded
  if (ipBuckets.size > 500) {
    for (const [key, timestamps] of ipBuckets.entries()) {
      const fresh = timestamps.filter((t) => t > windowStart);
      if (fresh.length === 0) {
        ipBuckets.delete(key);
      } else {
        ipBuckets.set(key, fresh);
      }
    }
  }

  const existing = ipBuckets.get(clientKey) ?? [];
  const recent = existing.filter((t) => t > windowStart);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipBuckets.set(clientKey, recent);
    return false;
  }
  recent.push(now);
  ipBuckets.set(clientKey, recent);
  return true;
}

async function appendContactMessage(record: ContactMessageRecord): Promise<void> {
  const execute = async () => {
    await fsp.mkdir(DATA_DIR, { recursive: true });

    let messages: ContactMessageRecord[] = [];
    if (fs.existsSync(MESSAGES_FILE)) {
      try {
        const raw = await fsp.readFile(MESSAGES_FILE, 'utf8');
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          messages = parsed as ContactMessageRecord[];
        }
      } catch (err) {
        console.error('Could not parse existing contact store; initializing fresh store.', err);
        messages = [];
      }
    }

    messages.push(record);
    const tempFile = path.resolve(
      DATA_DIR,
      `contact-messages.${crypto.randomUUID()}.tmp`
    );
    if (!tempFile.startsWith(DATA_DIR + path.sep)) {
      throw new Error('Invalid temporary file path.');
    }

    await fsp.writeFile(tempFile, JSON.stringify(messages, null, 2), 'utf8');
    await fsp.rename(tempFile, MESSAGES_FILE);
  };

  writeChain = writeChain.then(execute, execute);
  return writeChain;
}

function validateContactPayload(body: unknown): {
  valid: boolean;
  isSpamBot: boolean;
  errors: ValidationErrors;
  data?: { name: string; email: string; subject: string; message: string };
} {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {
      valid: false,
      isSpamBot: false,
      errors: { message: 'Please submit a valid JSON payload.' },
    };
  }

  const raw = body as Record<string, unknown>;

  // Honeypot check (hidden field should remain empty for human visitors)
  if (typeof raw.website === 'string' && raw.website.trim().length > 0) {
    return { valid: false, isSpamBot: true, errors: {} };
  }

  const name = typeof raw.name === 'string' ? sanitizeSingleLine(raw.name) : '';
  const email = typeof raw.email === 'string' ? sanitizeSingleLine(raw.email) : '';
  const subject = typeof raw.subject === 'string' ? sanitizeSingleLine(raw.subject) : '';
  const message = typeof raw.message === 'string' ? sanitizeMultiline(raw.message) : '';

  const errors: ValidationErrors = {};

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (name.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (email.length > 160 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 2) {
    errors.subject = 'Please add a short subject (at least 2 characters).';
  } else if (subject.length > 120) {
    errors.subject = 'Subject must be 120 characters or fewer.';
  }

  if (message.length < 10) {
    errors.message = 'Please write a message (at least 10 characters).';
  } else if (message.length > 2000) {
    errors.message = 'Message must be 2,000 characters or fewer.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, isSpamBot: false, errors };
  }

  return {
    valid: true,
    isSpamBot: false,
    errors: {},
    data: { name, email, subject, message },
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers compatible with iframe previews
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/contact', async (req, res) => {
    try {
      const clientKey = req.ip || 'unknown';
      if (!checkRateLimit(clientKey)) {
        res.status(429).json({
          ok: false,
          error: 'Too many messages sent recently. Please try again in a few minutes.',
        });
        return;
      }

      const result = validateContactPayload(req.body);
      if (result.isSpamBot) {
        res.status(201).json({
          ok: true,
          id: `MSG-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
          submittedAt: new Date().toISOString(),
        });
        return;
      }

      if (!result.valid || !result.data) {
        res.status(400).json({
          ok: false,
          error: 'Please review the highlighted fields and try again.',
          fieldErrors: result.errors,
        });
        return;
      }

      const record: ContactMessageRecord = {
        id: `MSG-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
        name: result.data.name,
        email: result.data.email,
        subject: result.data.subject,
        message: result.data.message,
        submittedAt: new Date().toISOString(),
      };

      await appendContactMessage(record);

      res.status(201).json({
        ok: true,
        id: record.id,
        submittedAt: record.submittedAt,
      });
    } catch (error) {
      console.error('Contact form submission error:', error);
      res.status(500).json({
        ok: false,
        error: 'Unable to save your message right now. Please try again shortly.',
      });
    }
  });

  app.get('/api/resume', (_req, res) => {
    try {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename="Varun_N_Resume.pdf"');
      res.setHeader('Cache-Control', 'no-cache');

      if (
        CUSTOM_RESUME_PATH.startsWith(PUBLIC_DIR + path.sep) &&
        fs.existsSync(CUSTOM_RESUME_PATH)
      ) {
        res.sendFile(CUSTOM_RESUME_PATH);
        return;
      }

      const pdfBuffer = buildPlaceholderResumePdf();
      res.setHeader('Content-Length', String(pdfBuffer.length));
      res.send(pdfBuffer);
    } catch (error) {
      console.error('Resume download error:', error);
      res.status(500).json({
        ok: false,
        error: 'Unable to generate resume PDF right now.',
      });
    }
  });

  // Catch invalid API endpoints cleanly
  app.use('/api', (_req, res) => {
    res.status(404).json({ ok: false, error: 'Endpoint not found.' });
  });

  // Handle malformed JSON payloads cleanly
  app.use(
    (
      err: Error & { status?: number; type?: string },
      _req: express.Request,
      res: express.Response,
      next: express.NextFunction
    ) => {
      if (err?.type === 'entity.parse.failed' || err?.status === 400) {
        res.status(400).json({
          ok: false,
          error: 'Invalid request payload.',
        });
        return;
      }
      if (err?.type === 'entity.too.large') {
        res.status(413).json({
          ok: false,
          error: 'Message payload is too large.',
        });
        return;
      }
      next(err);
    }
  );

  const distDir = path.resolve(__dirname, 'dist');
  const distIndex = path.resolve(distDir, 'index.html');

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distIndex)) {
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req, res) => {
      res.sendFile(distIndex);
    });
  } else {
    app.get('*', (_req, res) => {
      res.status(503).send('Application build not found. Run npm run build first.');
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
