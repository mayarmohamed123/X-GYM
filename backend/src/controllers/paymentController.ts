import type { Response, NextFunction } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { PaymentService } from '../services/paymentService.js';
import { paymentCreateSchema } from '../validators/schemas.js';
import { sendSuccess, sendFail } from '../utils/jsend.js';

export async function createPayment(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const body = paymentCreateSchema.parse(req.body);
    try {
      const payment = await PaymentService.createPayment(body);
      return sendSuccess(res, { payment }, 201);
    } catch (e: any) {
      if (e.message === 'Member not found') {
        return sendFail(res, { memberId: e.message }, 404);
      }
      if (e.message === 'Subscription does not belong to member') {
        return sendFail(res, { subscriptionId: e.message }, 400);
      }
      throw e;
    }
  } catch (e) {
    next(e);
  }
}

export async function listPayments(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const memberId = req.query.memberId ? Number(req.query.memberId) : undefined;
    const payments = await PaymentService.listPayments(memberId);
    return sendSuccess(res, { payments });
  } catch (e) {
    next(e);
  }
}

export async function deletePayment(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    try {
      await PaymentService.deletePayment(id);
      return sendSuccess(res, null, 204);
    } catch (e: any) {
      if (e.message === 'Payment not found') {
        return sendFail(res, { id: e.message }, 404);
      }
      throw e;
    }
  } catch (e) {
    next(e);
  }
}

