import { api } from '@/lib/api'
import type { AuthResponse } from '@/types/auth'
import type { LoginFormValues, RegisterFormValues } from '@/lib/schemas/auth'

export const authService = {
  login: async (values: LoginFormValues) => {
    return api<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(values),
    })
  },

  register: async (values: RegisterFormValues) => {
    return api('/auth/register', {
      method: 'POST',
      body: JSON.stringify(values),
    })
  },

  refresh: async (refreshToken: string) => {
    return api<AuthResponse>('/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    })
  },
}
