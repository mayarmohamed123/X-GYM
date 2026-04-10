export type Role = 'ADMIN' | 'RECEPTION' | 'TRAINER'

export interface User {
  id: number
  name: string
  email: string
  role: Role
  status: 'ACTIVE' | 'PENDING' | 'REJECTED' | 'BANNED'
  specialization?: string
  createdAt: string
  updatedAt: string
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  user: User
}
