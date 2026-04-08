import jwt, { type SignOptions } from 'jsonwebtoken';
import { env } from '../config/env.js';
import type { UserRole } from '../models/User.js';

export type AccessPayload = { sub: number; role: UserRole; type: 'access' };
export type RefreshPayload = { sub: number; type: 'refresh' };

const accessSignOpts: SignOptions = {
  expiresIn: env.jwt.accessExpires as SignOptions['expiresIn'],
};
const refreshSignOpts: SignOptions = {
  expiresIn: env.jwt.refreshExpires as SignOptions['expiresIn'],
};

export function signAccessToken(userId: number, role: UserRole): string {
  const payload: AccessPayload = { sub: userId, role, type: 'access' };
  return jwt.sign(payload, env.jwt.accessSecret, accessSignOpts);
}

export function signRefreshToken(userId: number): string {
  const payload: RefreshPayload = { sub: userId, type: 'refresh' };
  return jwt.sign(payload, env.jwt.refreshSecret, refreshSignOpts);
}

export function verifyAccessToken(token: string): AccessPayload {
  const decoded = jwt.verify(token, env.jwt.accessSecret);
  const p = decoded as unknown as AccessPayload;
  if (p.type !== 'access') throw new Error('Invalid token');
  return p;
}

export function verifyRefreshToken(token: string): RefreshPayload {
  const decoded = jwt.verify(token, env.jwt.refreshSecret);
  const p = decoded as unknown as RefreshPayload;
  if (p.type !== 'refresh') throw new Error('Invalid token');
  return p;
}
