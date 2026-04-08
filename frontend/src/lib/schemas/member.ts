import { z } from 'zod'

export const memberSchema = z.object({
  fullName: z.string().min(2, 'الاسم مطلوب').max(160, 'الاسم طويل جداً'),
  phone: z.string().min(6, 'رقم الهاتف مطلوب').max(32, 'رقم الهاتف طويل جداً'),
  email: z.union([z.string().email('بريد غير صالح').max(191), z.literal('')]).optional(),
  age: z.coerce.number().min(1).max(120).optional(),
  gender: z.string().max(32, 'الجنس طويل جداً').optional(),
})

export type MemberFormValues = z.infer<typeof memberSchema>
