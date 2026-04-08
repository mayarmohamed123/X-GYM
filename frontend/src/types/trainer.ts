import type { User } from './auth'

export interface Trainer {
  id?: number
  userId?: number
  specialization: string
  status?: string
  User?: Partial<User>
  GymClasses?: { id: number; name: string; schedule: string; capacity: number }[]
}
