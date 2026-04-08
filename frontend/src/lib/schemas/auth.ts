import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('بريد غير صالح').max(191),
  password: z.string().min(1, 'كلمة المرور مطلوبة'),
})

export type LoginFormValues = z.infer<typeof loginSchema>

export const registerSchema = z.object({
  name: z.string().min(2, 'الاسم مطلوب').max(120, 'الاسم طويل جداً'),
  email: z.string().email('بريد غير صالح').max(191),
  password: z.string().min(6, 'كلمة المرور قصيرة').max(255),
  specialization: z.string().max(100).optional(),
})

export type RegisterFormValues = z.infer<typeof registerSchema>
