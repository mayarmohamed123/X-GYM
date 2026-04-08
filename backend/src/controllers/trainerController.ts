import type { Response, NextFunction } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { TrainerService } from '../services/trainerService.js';
import { sendSuccess, sendFail } from '../utils/jsend.js';

export async function myProfile(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const trainer = await TrainerService.getTrainerProfile(req.dbUser!.id);
    if (!trainer) {
      return sendFail(res, { profile: 'Trainer profile not found' }, 404);
    }
    return sendSuccess(res, { trainer });
  } catch (e) {
    next(e);
  }
}

