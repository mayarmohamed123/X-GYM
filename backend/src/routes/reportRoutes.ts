import { Router } from 'express';
import * as ctrl from '../controllers/reportController.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const r = Router();

r.use(authenticate, requireRole('ADMIN', 'RECEPTION'));

r.get('/finance', ctrl.financeReport);
r.get('/members', ctrl.memberStats);
r.get('/attendance', ctrl.attendanceReport);

export default r;
