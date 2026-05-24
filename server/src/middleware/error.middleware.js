import { ZodError } from 'zod';

// Centralized error handler. Place LAST in the middleware chain.
export function errorHandler(err, req, res, next) {
  // Zod validation errors
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: 'Validation failed',
      issues: err.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
    });
  }

  // Prisma unique constraint
  if (err?.code === 'P2002') {
    return res.status(409).json({
      error: 'Unique constraint violation',
      target: err.meta?.target,
    });
  }

  // Known operational errors (we throw {status, message})
  if (err?.status && err?.message) {
    return res.status(err.status).json({ error: err.message });
  }

  console.error('[unhandled]', err);
  res.status(500).json({ error: 'Internal server error' });
}

export function notFound(req, res) {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
}
