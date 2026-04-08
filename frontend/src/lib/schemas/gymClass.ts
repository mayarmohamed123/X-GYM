import { z } from 'zod'

export const gymClassSchema = z.object({
  name: z.string().min(1, 'اسم الحصة مطلوب').max(160, 'اسم الحصة طويل جداً'),
  trainerId: z.coerce.number().int().positive('المدرب مطلوب'),
  schedule: z.string().min(1, 'الجدول مطلوب'),
  capacity: z.coerce.number().int().positive().max(500, 'السعة القصوى 500').optional(),
})

export type GymClassFormValues = z.infer<typeof gymClassSchema>
