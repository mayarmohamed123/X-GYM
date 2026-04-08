import { z } from 'zod'

export const subscriptionSchema = z.object({
  memberId: z.coerce.number().int().positive('رقم العضو مطلوب'),
  planName: z.string().min(1, 'اسم الخطة مطلوب').max(120, 'اسم الخطة طويل جداً'),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'التاريخ غير صالح'),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'التاريخ غير صالح'),
  price: z.coerce.number().nonnegative('السعر لا يمكن أن يكون سالباً').max(9999999999.99),
})

export type SubscriptionFormValues = z.infer<typeof subscriptionSchema>
