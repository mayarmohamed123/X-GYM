import { api } from '@/lib/api'
import type { User } from '@/types/auth'
import type { UserCreateFormValues } from '@/lib/schemas/user'

export const userService = {
  list: async () => {
    return api<{ users: User[] }>('/users')
  },

  create: async (values: UserCreateFormValues) => {
    return api('/users', {
      method: 'POST',
      body: JSON.stringify(values),
    })
  },

  act: async (id: number, action: 'approve' | 'reject' | 'ban') => {
    return api(`/users/${id}/${action}`, {
      method: 'PUT',
    })
  },
}
