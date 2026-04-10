import { Router } from 'express';
import * as ctrl from '../controllers/memberController.js';
import { authenticate, requireRole } from '../middleware/auth.js';
import { auditLog } from '../middleware/auditMiddleware.js';

const r = Router();

r.use(authenticate, requireRole('ADMIN', 'RECEPTION'));
r.use(auditLog('MEMBER'));

r.post('/', ctrl.createMember);
r.get('/', ctrl.listMembers);
r.get('/:id', ctrl.getMember);
r.put('/:id', ctrl.updateMember);
r.delete('/:id', ctrl.deleteMember);

export default r;
