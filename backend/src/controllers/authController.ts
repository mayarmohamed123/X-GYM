import type { Response, NextFunction } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { AuthService } from '../services/authService.js';
import {
  loginSchema,
  trainerRegisterSchema,
  refreshSchema,
} from '../validators/schemas.js';
import { sendSuccess, sendFail } from '../utils/jsend.js';

export async function registerTrainer(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const body = trainerRegisterSchema.parse(req.body);
    try {
      const user = await AuthService.registerTrainer(body);
      const userObj = user.get({ plain: true }) as any;
      delete userObj.password;

      return sendSuccess(res, {
        message: 'Registration submitted. Awaiting admin approval.',
        user: userObj,
      }, 201);
    } catch (e: any) {
      if (e.message === 'Email already registered') {
        return sendFail(res, { email: e.message }, 409);
      }
      throw e;
    }
  } catch (e) {
    next(e);
  }
}

export async function login(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const body = loginSchema.parse(req.body);
    try {
      const result = await AuthService.login(body);
      return sendSuccess(res, result);
    } catch (e: any) {
      if (e.message === 'Invalid credentials') {
        return sendFail(res, { credentials: e.message }, 401);
      }
      if (e.message === 'Account not active') {
        return sendFail(res, { status: e.status, message: e.message }, 403);
      }
      throw e;
    }
  } catch (e) {
    next(e);
  }
}

export async function refresh(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const body = refreshSchema.parse(req.body);
    const result = await AuthService.refreshToken(body.refreshToken);
    return sendSuccess(res, result);
  } catch (e: any) {
    return sendFail(res, { refreshToken: 'Invalid refresh token' }, 401);
  }
}

