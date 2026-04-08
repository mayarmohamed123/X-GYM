import { useCallback, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { ToastContext } from './toast-context-core'

type Toast = { id: number; message: string; variant: 'success' | 'error' }

let id = 0

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const push = useCallback((message: string, variant: 'success' | 'error' = 'success') => {
    const nid = ++id
    setToasts((t) => [...t, { id: nid, message, variant }])
    window.setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== nid))
    }, 4200)
  }, [])

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed bottom-4 inset-s-4 z-50 flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={cn(
              'pointer-events-auto rounded-lg border px-4 py-3 text-sm shadow-lg',
              t.variant === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-red-200 bg-red-50 text-red-900'
            )}
            role="status"
          >
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
