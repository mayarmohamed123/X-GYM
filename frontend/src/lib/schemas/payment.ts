import { z } from 'zod'

export const paymentSchema = z.object({
  memberId: z.coerce.number().int().positive('رقم العضو مطلوب'),
  subscriptionId: z.preprocess((x) => {
    if (x === '' || x === null || x === undefined) return undefined
    const n = Number(x)
    return Number.isFinite(n) && n > 0 ? n : undefined
  }, z.number().int().positive().optional()),
  amount: z.coerce.number().positive('المبلغ يجب أن يكون موجباً').max(9999999999.99),
  paymentDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'التاريخ غير صالح'),
  method: z.string().min(1, 'الطريقة مطلوبة').max(64, 'الطريقة طويلة جداً'),
})

export type PaymentFormValues = z.infer<typeof paymentSchema>
