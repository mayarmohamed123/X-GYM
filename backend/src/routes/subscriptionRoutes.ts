import { Router } from 'express';
import * as ctrl from '../controllers/subscriptionController.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const r = Router();

r.use(authenticate, requireRole('ADMIN', 'RECEPTION'));

r.post('/', ctrl.createSubscription);
r.get('/', ctrl.listSubscriptions);
r.put('/:id', ctrl.updateSubscription);
r.delete('/:id', ctrl.deleteSubscription);

export default r;
