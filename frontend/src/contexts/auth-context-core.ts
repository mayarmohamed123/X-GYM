import { createContext, useContext } from 'react'
import { getAccessToken } from '@/lib/api'
import type { User as AuthUser } from '@/types/auth'

export type AuthState = {
  user: AuthUser | null
  ready: boolean
  setSession: (user: AuthUser, accessToken: string, refreshToken: string) => void
  logout: () => void
}

export const AuthContext = createContext<AuthState | null>(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth outside provider')
  return ctx
}

export function useHasSession() {
  return Boolean(getAccessToken())
}
