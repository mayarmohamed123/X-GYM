import type { Request } from 'express';
import type { AccessPayload } from '../utils/jwt.js';
import type { User } from '../models/index.js';

export type AuthRequest = Request & { 
  user?: AccessPayload; 
  dbUser?: User 
};
