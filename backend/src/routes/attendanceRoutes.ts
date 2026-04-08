import { Router } from 'express';
import * as ctrl from '../controllers/attendanceController.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const r = Router();

r.get('/', authenticate, requireRole('ADMIN', 'RECEPTION'), ctrl.listAttendance);
r.post('/check-in', authenticate, requireRole('ADMIN', 'RECEPTION'), ctrl.checkIn);
r.get(
  '/dashboard',
  authenticate,
  requireRole('ADMIN', 'RECEPTION'),
  ctrl.attendanceDashboard
);

export default r;

