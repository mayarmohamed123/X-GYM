import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { sendFail, sendError } from '../utils/jsend.js';

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ZodError) {
    return sendFail(res, err.flatten().fieldErrors, 400);
  }

  if (err instanceof Error) {
    const msg = err.message;
    if (msg === 'Unauthorized' || msg === 'Invalid token' || msg === 'Forbidden') {
      const status = msg === 'Forbidden' ? 403 : 401;
      return sendError(res, msg, status);
    }
    
    // Handle other known errors if necessary
    return sendError(res, msg, 500);
  }

  console.error(err);
  return sendError(res, 'Internal server error', 500);
}
