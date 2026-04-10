import type { Response, NextFunction } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { AuthService } from '../services/authService.js';
import { env } from '../config/env.js';
import {
  loginSchema,
  trainerRegisterSchema,
  refreshSchema,
} from '../validators/schemas.js';
import { sendSuccess, sendFail } from '../utils/jsend.js';

const COOKIE_OPTS = {
  httpOnly: true,
  secure: env.nodeEnv === 'production',
  sameSite: 'strict' as const,
  path: '/', // Changed to root to allow global access for refresh
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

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
      const { accessToken, refreshToken, user } = await AuthService.login(body);
      
      res.cookie('refreshToken', refreshToken, COOKIE_OPTS);

      return sendSuccess(res, {
        accessToken,
        user,
      });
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
    // Check cookie first, fallback to body (for transition if needed, but we'll stick to cookie)
    const token = req.cookies.refreshToken || req.body.refreshToken;
    
    if (!token) {
      return sendFail(res, { refreshToken: 'Refresh token missing' }, 401);
    }

    const { accessToken, refreshToken: newRefreshToken } = await AuthService.refreshToken(token);
    
    res.cookie('refreshToken', newRefreshToken, COOKIE_OPTS);

    return sendSuccess(res, { accessToken });
  } catch (e: any) {
    res.clearCookie('refreshToken');
    return sendFail(res, { refreshToken: 'Invalid refresh token' }, 401);
  }
}

export async function logout(req: AuthRequest, res: Response) {
  res.clearCookie('refreshToken');
  return sendSuccess(res, { message: 'Logged out successfully' });
}

