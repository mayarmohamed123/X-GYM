import { api } from '@/lib/api'
import type { ExpenseFormValues } from '@/lib/schemas/expense'

export interface Expense {
  id: number
  description: string
  amount: string | number
  expenseDate: string
  category: string | null
  createdAt: string
  updatedAt: string
}

export const expenseService = {
  list: async () => {
    return api<{ expenses: Expense[] }>('/expenses')
  },

  create: async (values: ExpenseFormValues) => {
    return api('/expenses', {
      method: 'POST',
      body: JSON.stringify(values),
    })
  },

  delete: async (id: number) => {
    return api(`/expenses/${id}`, {
      method: 'DELETE',
    })
  },
}
