import { Router } from 'express';
import * as ctrl from '../controllers/expenseController.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const r = Router();

r.get('/', authenticate, requireRole('ADMIN', 'RECEPTION'), ctrl.listExpenses);
r.post('/', authenticate, requireRole('ADMIN'), ctrl.createExpense);
r.delete('/:id', authenticate, requireRole('ADMIN'), ctrl.deleteExpense);

export default r;

