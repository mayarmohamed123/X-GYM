import type { Request, Response, NextFunction } from 'express';

import { verifyAccessToken } from '../utils/jwt.js';
import { User } from '../models/index.js';
import type { UserRole } from '../types/user.js';
export type { AuthRequest } from '../types/auth.js';
import { AuthRequest } from '../types/auth.js';


function getBearer(req: Request): string | null {
  const h = req.headers.authorization;
  if (!h?.startsWith('Bearer ')) return null;
  return h.slice(7);
}

export async function authenticate(req: AuthRequest, _res: Response, next: NextFunction) {
  try {
    const token = getBearer(req);
    if (!token) throw new Error('Unauthorized');
    const payload = verifyAccessToken(token);
    const dbUser = await User.findByPk(payload.sub);
    if (!dbUser || dbUser.status !== 'ACTIVE') throw new Error('Unauthorized');
    req.user = payload;
    req.dbUser = dbUser;
    next();
  } catch {
    next(new Error('Unauthorized'));
  }
}

export function requireRole(...roles: UserRole[]) {
  return (req: AuthRequest, _res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new Error('Forbidden'));
    }
    next();
  };
}
