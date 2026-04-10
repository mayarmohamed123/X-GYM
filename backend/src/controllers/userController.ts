import type { Response, NextFunction } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { UserService } from '../services/userService.js';
import { createUserSchema, listUsersQuerySchema } from '../validators/schemas.js';
import { sendSuccess, sendFail } from '../utils/jsend.js';

export async function createUser(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const body = createUserSchema.parse(req.body);
    try {
      const user = await UserService.createUser(body, req.dbUser?.id ?? null);
      return sendSuccess(res, { user }, 201);
    } catch (e: any) {
      if (e.message === 'Email already in use') {
        return sendFail(res, { email: e.message }, 409);
      }
      throw e;
    }
  } catch (e) {
    next(e);
  }
}

export async function listUsers(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const q = listUsersQuerySchema.parse(req.query);
    const users = await UserService.listUsers(q);
    return sendSuccess(res, { users });
  } catch (e) {
    next(e);
  }
}

export async function approveUser(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const userAtStart = await UserService.getUserById(id);
    
    if (!userAtStart || userAtStart.role !== 'TRAINER') {
      return sendFail(res, { id: 'Pending trainer not found' }, 404);
    }
    if (userAtStart.status !== 'PENDING') {
      return sendFail(res, { status: 'User is not pending approval' }, 400);
    }

    const user = await UserService.updateStatus(id, 'ACTIVE');
    return sendSuccess(res, { user });
  } catch (e: any) {
    if (e.message === 'User not found') {
      return sendFail(res, { id: e.message }, 404);
    }
    next(e);
  }
}

export async function rejectUser(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const userAtStart = await UserService.getUserById(id);
    
    if (!userAtStart || userAtStart.role !== 'TRAINER') {
      return sendFail(res, { id: 'Trainer not found' }, 404);
    }
    if (userAtStart.status !== 'PENDING') {
      return sendFail(res, { status: 'User is not pending approval' }, 400);
    }

    const user = await UserService.updateStatus(id, 'REJECTED');
    return sendSuccess(res, { user });
  } catch (e: any) {
    if (e.message === 'User not found') {
      return sendFail(res, { id: e.message }, 404);
    }
    next(e);
  }
}

export async function deleteUser(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    await UserService.deleteUser(id);
    return sendSuccess(res, null, 204);
  } catch (e: any) {
    if (e.message === 'User not found') {
      return sendFail(res, { id: e.message }, 404);
    }
  }
}

export async function banUser(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    if (id === req.dbUser!.id) {
      return sendFail(res, { id: 'You cannot ban yourself' }, 400);
    }

    const user = await UserService.updateStatus(id, 'BANNED');
    return sendSuccess(res, { user });
  } catch (e: any) {
    if (e.message === 'User not found') {
      return sendFail(res, { id: e.message }, 404);
    }
    next(e);
  }
}
