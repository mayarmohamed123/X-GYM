import type { Response, NextFunction } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { SubscriptionService } from '../services/subscriptionService.js';
import { subscriptionCreateSchema, subscriptionUpdateSchema } from '../validators/schemas.js';
import { sendSuccess, sendFail } from '../utils/jsend.js';

export async function createSubscription(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const body = subscriptionCreateSchema.parse(req.body);
    try {
      const subscription = await SubscriptionService.createSubscription(body);
      return sendSuccess(res, { subscription }, 201);
    } catch (e: any) {
      if (e.message === 'Member not found') {
        return sendFail(res, { memberId: e.message }, 404);
      }
      if (e.message === 'endDate must be on or after startDate') {
        return sendFail(res, { endDate: e.message }, 400);
      }
      throw e;
    }
  } catch (e) {
    next(e);
  }
}

export async function listSubscriptions(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const memberId = req.query.memberId ? Number(req.query.memberId) : undefined;
    const status = typeof req.query.status === 'string' ? req.query.status : undefined;
    
    const subscriptions = await SubscriptionService.listSubscriptions({ memberId, status });
    return sendSuccess(res, { subscriptions });
  } catch (e) {
    next(e);
  }
}

export async function updateSubscription(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const body = subscriptionUpdateSchema.parse(req.body);

    try {
      const subscription = await SubscriptionService.updateSubscription(id, body);
      return sendSuccess(res, { subscription });
    } catch (e: any) {
      if (e.message === 'Subscription not found') {
        return sendFail(res, { id: e.message }, 404);
      }
      if (e.message === 'endDate must be on or after startDate') {
        return sendFail(res, { endDate: e.message }, 400);
      }
      throw e;
    }
  } catch (e) {
    next(e);
  }
}

export async function deleteSubscription(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    try {
      await SubscriptionService.deleteSubscription(id);
      return sendSuccess(res, null, 204);
    } catch (e: any) {
      if (e.message === 'Subscription not found') {
        return sendFail(res, { id: e.message }, 404);
      }
      throw e;
    }
  } catch (e) {
    next(e);
  }
}

