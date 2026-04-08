import { Expense } from '../models/index.js';

export class ExpenseService {
  static async createExpense(data: any) {
    return await Expense.create({
      description: data.description,
      amount: String(data.amount),
      expenseDate: data.expenseDate,
      category: data.category ?? null,
    });
  }

  static async listExpenses() {
    return await Expense.findAll({
      order: [['expenseDate', 'DESC'], ['id', 'DESC']],
      limit: 500,
    });
  }

  static async deleteExpense(id: number) {
    const expense = await Expense.findByPk(id);
    if (!expense) {
      throw new Error('Expense not found');
    }
    return await expense.destroy();
  }
}
