import { api } from '@/lib/api'

export interface TrainerMe {
  specialization: string
  User?: { name: string; email: string }
  GymClasses?: { id: number; name: string; schedule: string; capacity: number }[]
}

export const trainerService = {
  getMe: async () => {
    return api<{ trainer: TrainerMe }>('/trainers/me')
  },
}
