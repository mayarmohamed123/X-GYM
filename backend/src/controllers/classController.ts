import type { Response, NextFunction } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { ClassService } from '../services/classService.js';
import { Trainer } from '../models/index.js';
import { gymClassSchema } from '../validators/schemas.js';
import { sendSuccess, sendFail } from '../utils/jsend.js';

export async function listClasses(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    let trainerId: number | undefined;
    if (req.user!.role === 'TRAINER') {
      const trainerProfile = await Trainer.findOne({ where: { userId: req.dbUser!.id } });
      if (trainerProfile) {
        trainerId = trainerProfile.id;
      }
    }

    const classes = await ClassService.listClasses(trainerId ? { trainerId } : {});
    return sendSuccess(res, { classes });
  } catch (e) {
    next(e);
  }
}

export async function createClass(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const body = gymClassSchema.parse(req.body);
    try {
      const gymClass = await ClassService.createClass(body);
      return sendSuccess(res, { class: gymClass }, 201);
    } catch (e: any) {
      if (e.message === 'Trainer not found') {
        return sendFail(res, { trainerId: e.message }, 404);
      }
      if (e.message === 'Trainer account is not active') {
        return sendFail(res, { trainerId: e.message }, 400);
      }
      throw e;
    }
  } catch (e) {
    next(e);
  }
}

export async function updateClass(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const body = gymClassSchema.partial().parse(req.body);

    try {
      const gymClass = await ClassService.updateClass(id, body);
      return sendSuccess(res, { class: gymClass });
    } catch (e: any) {
      if (e.message === 'Class not found') {
        return sendFail(res, { id: e.message }, 404);
      }
      if (e.message === 'Trainer not found') {
        return sendFail(res, { trainerId: e.message }, 404);
      }
      throw e;
    }
  } catch (e) {
    next(e);
  }
}

export async function deleteClass(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    try {
      await ClassService.deleteClass(id);
      return sendSuccess(res, null, 204);
    } catch (e: any) {
      if (e.message === 'Class not found') {
        return sendFail(res, { id: e.message }, 404);
      }
      throw e;
    }
  } catch (e) {
    next(e);
  }
}

