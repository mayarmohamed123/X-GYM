import { Router } from 'express';
import * as ctrl from '../controllers/paymentController.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const r = Router();

r.use(authenticate, requireRole('ADMIN', 'RECEPTION'));

r.post('/', ctrl.createPayment);
r.get('/', ctrl.listPayments);
r.delete('/:id', ctrl.deletePayment);

export default r;

