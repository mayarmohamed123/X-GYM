import type { Response, NextFunction } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { AttendanceService } from '../services/attendanceService.js';
import { findMemberByScanCode } from '../services/memberCode.js';
import { attendanceCodeSchema } from '../validators/schemas.js';
import { sendSuccess, sendFail, sendError } from '../utils/jsend.js';

export async function checkIn(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const body = attendanceCodeSchema.parse(req.body);
    const member = await findMemberByScanCode(body.code);

    if (!member) {
      return sendFail(res, { code: 'Member not found for this code' }, 404);
    }

    if (member.status !== 'ACTIVE') {
      return sendFail(res, { status: 'Member is not active' }, 400);
    }

    try {
      const attendance = await AttendanceService.createAttendance(member.id);
      return sendSuccess(res, { attendance }, 201);
    } catch (error: any) {
      if (error.message === 'Member has already checked in today') {
        return sendFail(res, { message: error.message }, 400);
      }
      throw error;
    }
  } catch (e) {
    next(e);
  }
}

/** Dashboard: today's check-ins and stats */
export async function attendanceDashboard(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const stats = await AttendanceService.getDashboardStats();
    return sendSuccess(res, stats);
  } catch (e) {
    next(e);
  }
}

/** List attendance history */
export async function listAttendance(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const limit = parseInt(req.query.limit as string) || 50;
    const offset = parseInt(req.query.offset as string) || 0;
    const data = await AttendanceService.getAllAttendance(limit, offset);
    return sendSuccess(res, data);
  } catch (e) {
    next(e);
  }
}

