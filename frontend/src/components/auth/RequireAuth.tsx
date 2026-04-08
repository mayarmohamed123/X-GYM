import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@/contexts/auth-context-core'
import { Skeleton } from '@/components/ui/skeleton'

export function RequireAuth() {
  const { user, ready } = useAuth()

  if (!ready) {
    return (
      <div className="space-y-3 p-8">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-64 w-full max-w-xl" />
      </div>
    )
  }

  if (!user) return <Navigate to="/login" replace />

  return <Outlet />
}
