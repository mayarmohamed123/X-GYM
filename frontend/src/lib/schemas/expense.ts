import { z } from 'zod'

export const expenseSchema = z.object({
  description: z.string().min(1, 'الوصف مطلوب').max(255, 'الوصف طويل جداً'),
  amount: z.coerce.number().positive('المبلغ يجب أن يكون موجباً').max(9999999999.99),
  category: z.string().max(64, 'التصنيف طويل جداً').optional(),
  expenseDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'التاريخ غير صالح'),
})

export type ExpenseFormValues = z.infer<typeof expenseSchema>
