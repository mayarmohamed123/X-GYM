import type { Response, NextFunction } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { ReportService } from '../services/reportService.js';
import { reportRangeSchema } from '../validators/schemas.js';
import { sendSuccess } from '../utils/jsend.js';

function parseRange(query: Record<string, unknown>) {
  const q = reportRangeSchema.parse({
    from: query.from,
    to: query.to,
  });
  const to = q.to ?? new Date().toISOString().slice(0, 10);
  const from = q.from ?? to;
  return { from, to };
}

export async function financeReport(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { from, to } = parseRange(req.query as Record<string, unknown>);
    const result = await ReportService.getFinanceReport(from, to);
    return sendSuccess(res, result);
  } catch (e) {
    next(e);
  }
}

export async function memberStats(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const result = await ReportService.getMemberStats();
    return sendSuccess(res, result);
  } catch (e) {
    next(e);
  }
}

export async function attendanceReport(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { from, to } = parseRange(req.query as Record<string, unknown>);
    const result = await ReportService.getAttendanceReport(from, to);
    return sendSuccess(res, result);
  } catch (e) {
    next(e);
  }
}

