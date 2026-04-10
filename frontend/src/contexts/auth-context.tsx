import {
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { clearTokens, getAccessToken, setTokens, api } from '@/lib/api'
import type { User as AuthUser } from '@/types/auth'
import { AuthContext } from './auth-context-core'

const USER_KEY = 'xgym_user'

function getInitialUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_KEY)
  if (!raw) return null
  try {
    const u = JSON.parse(raw) as AuthUser
    // Even if access token is gone from memory (on fresh start),
    // we return the user and let the first API call trigger a refresh via cookie.
    return u
  } catch {
    localStorage.removeItem(USER_KEY)
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(getInitialUser)
  const [ready] = useState(true)

  const persistUser = useCallback((u: AuthUser | null) => {
    setUser(u)
    if (u) localStorage.setItem(USER_KEY, JSON.stringify(u))
    else localStorage.removeItem(USER_KEY)
  }, [])

  const setSession = useCallback((u: AuthUser, at: string) => {
    setTokens(at)
    persistUser(u)
  }, [persistUser])

  const logout = useCallback(async () => {
    try {
      await api('/auth/logout', { method: 'POST' })
    } catch {
      // Ignore if logout fails on server
    }
    clearTokens()
    persistUser(null)
  }, [persistUser])

  const value = useMemo(
    () => ({
      user,
      ready,
      setSession,
      logout,
    }),
    [user, ready, setSession, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
