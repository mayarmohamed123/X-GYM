import { Router } from 'express';
import * as ctrl from '../controllers/classController.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const r = Router();

r.get('/', authenticate, ctrl.listClasses);
r.post('/', authenticate, requireRole('ADMIN'), ctrl.createClass);
r.put('/:id', authenticate, requireRole('ADMIN'), ctrl.updateClass);
r.delete('/:id', authenticate, requireRole('ADMIN'), ctrl.deleteClass);

export default r;
