import { z } from 'zod'

export const userCreateSchema = z.object({
  name: z.string().min(2, 'الاسم مطلوب'),
  email: z.string().email('بريد غير صالح'),
  password: z.string().min(6, 'كلمة المرور قصيرة'),
  role: z.enum(['TRAINER', 'RECEPTION']),
  specialization: z.string().optional(),
})

export type UserCreateFormValues = z.infer<typeof userCreateSchema>
