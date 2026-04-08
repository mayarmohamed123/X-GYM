import { Router } from 'express';
import * as ctrl from '../controllers/trainerController.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const r = Router();

r.get('/me', authenticate, requireRole('TRAINER'), ctrl.myProfile);

export default r;
