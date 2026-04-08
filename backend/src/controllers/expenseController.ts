import type { Response, NextFunction } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { ExpenseService } from '../services/expenseService.js';
import { expenseSchema } from '../validators/schemas.js';
import { sendSuccess, sendFail } from '../utils/jsend.js';

export async function createExpense(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const body = expenseSchema.parse(req.body);
    const expense = await ExpenseService.createExpense(body);
    return sendSuccess(res, { expense }, 201);
  } catch (e) {
    next(e);
  }
}

export async function listExpenses(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const expenses = await ExpenseService.listExpenses();
    return sendSuccess(res, { expenses });
  } catch (e) {
    next(e);
  }
}

export async function deleteExpense(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    try {
      await ExpenseService.deleteExpense(id);
      return sendSuccess(res, null, 204);
    } catch (e: any) {
      if (e.message === 'Expense not found') {
        return sendFail(res, { id: e.message }, 404);
      }
      throw e;
    }
  } catch (e) {
    next(e);
  }
}

