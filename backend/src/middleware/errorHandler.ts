import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { sendFail, sendError } from '../utils/jsend.js';
import { AppError } from '../utils/AppError.js';

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ZodError) {
    return sendFail(res, err.flatten().fieldErrors, 400);
  }

  if (err instanceof AppError) {
    return sendError(res, err.message, err.statusCode);
  }

  if (err instanceof Error) {
    const msg = err.message;
    // Handle specific legacy error messages if any
    if (msg === 'Unauthorized' || msg === 'Invalid token' || msg === 'Forbidden') {
      const status = msg === 'Forbidden' ? 403 : 401;
      return sendError(res, msg, status);
    }
  }

  // Unexpected errors: Log internally and send generic message to client
  console.error('[Unexpected Error]:', err);
  return sendError(res, 'An unexpected error occurred', 500);
}
