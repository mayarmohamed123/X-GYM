import {
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { clearTokens, getAccessToken, setTokens } from '@/lib/api'
import type { User as AuthUser } from '@/types/auth'
import { AuthContext } from './auth-context-core'

const USER_KEY = 'xgym_user'

function getInitialUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_KEY)
  if (!raw) return null
  try {
    const u = JSON.parse(raw) as AuthUser
    if (!getAccessToken()) {
      localStorage.removeItem(USER_KEY)
      return null
    }
    return u
  } catch {
    localStorage.removeItem(USER_KEY)
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(getInitialUser)
  // Since we initialize from localStorage synchronously, it's "ready" immediately
  const [ready] = useState(true)

  const persistUser = useCallback((u: AuthUser | null) => {
    setUser(u)
    if (u) localStorage.setItem(USER_KEY, JSON.stringify(u))
    else localStorage.removeItem(USER_KEY)
  }, [])

  const setSession = useCallback((u: AuthUser, at: string, rt: string) => {
    setTokens(at, rt)
    persistUser(u)
  }, [persistUser])

  const logout = useCallback(() => {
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
