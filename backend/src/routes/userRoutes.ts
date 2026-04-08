import { Router } from 'express';
import * as ctrl from '../controllers/userController.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const r = Router();

r.use(authenticate, requireRole('ADMIN'));

r.post('/', ctrl.createUser);
r.get('/', ctrl.listUsers);
r.put('/:id/approve', ctrl.approveUser);
r.put('/:id/reject', ctrl.rejectUser);
r.delete('/:id', ctrl.deleteUser);

export default r;

