import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const trainerRegisterSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  password: z.string().min(6),
  specialization: z.string().min(1).max(255).optional(),
});

export const refreshSchema = z.object({
  refreshToken: z.string().min(10),
});

export const createUserSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['TRAINER', 'RECEPTION']),
  specialization: z.string().min(1).max(255).optional(),
});

export const listUsersQuerySchema = z.object({
  role: z.enum(['ADMIN', 'RECEPTION', 'TRAINER']).optional(),
  status: z.enum(['ACTIVE', 'PENDING', 'REJECTED']).optional(),
});

export const memberCreateSchema = z.object({
  fullName: z.string().min(2).max(160),
  phone: z.string().min(6).max(32),
  email: z.string().email().optional().or(z.literal('')),
  age: z.coerce.number().int().min(1).max(120).optional(),
  gender: z.string().max(32).optional(),
  status: z.string().max(32).optional(),
});

export const memberUpdateSchema = memberCreateSchema.partial();

export const attendanceCodeSchema = z.object({
  code: z.string().min(1).max(200),
});

export const paymentCreateSchema = z.object({
  memberId: z.coerce.number().int().positive(),
  subscriptionId: z.coerce.number().int().positive().optional().nullable(),
  amount: z.coerce.number().positive(),
  paymentDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  method: z.string().min(1).max(64),
});

export const subscriptionCreateSchema = z.object({
  memberId: z.coerce.number().int().positive(),
  planName: z.string().min(1).max(120),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  price: z.coerce.number().nonnegative(),
  status: z.string().max(32).optional(),
});

export const subscriptionUpdateSchema = subscriptionCreateSchema.partial().omit({ memberId: true });

export const reportRangeSchema = z.object({
  from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  to: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

export const gymClassSchema = z.object({
  name: z.string().min(1).max(160),
  trainerId: z.coerce.number().int().positive(),
  schedule: z.string().min(1),
  capacity: z.coerce.number().int().positive().max(500).optional(),
});

export const expenseSchema = z.object({
  description: z.string().min(1).max(255),
  amount: z.coerce.number().positive(),
  expenseDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  category: z.string().max(64).optional(),
});
