import { api } from '@/lib/api'
import type { GymClassFormValues } from '@/lib/schemas/gymClass'

export interface GymClass {
  id: number
  name: string
  trainerId: number
  schedule: string
  capacity: number
  Trainer?: { User?: { name: string } }
}

export interface TrainerUser {
  id: number
  name: string
  Trainer?: { id: number; specialization: string }
}

export const gymClassService = {
  list: async () => {
    return api<{ classes: GymClass[] }>('/classes')
  },

  listActiveTrainers: async () => {
    return api<{ users: TrainerUser[] }>('/users?role=TRAINER&status=ACTIVE')
  },

  create: async (values: GymClassFormValues) => {
    return api('/classes', {
      method: 'POST',
      body: JSON.stringify(values),
    })
  },
}
