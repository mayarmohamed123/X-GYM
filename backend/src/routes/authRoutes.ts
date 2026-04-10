import { Router } from 'express';
import * as auth from '../controllers/authController.js';
import { authLimiter } from '../middleware/rateLimit.js';

const r = Router();

r.post('/register', authLimiter, auth.registerTrainer);
r.post('/login', authLimiter, auth.login);
r.post('/refresh', authLimiter, auth.refresh);
r.post('/logout', auth.logout);

export default r;
