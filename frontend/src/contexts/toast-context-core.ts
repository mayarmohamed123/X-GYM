import { createContext, useContext } from 'react'

export const ToastContext = createContext<(message: string, variant?: 'success' | 'error') => void>(() => {})

export function useToast() {
  return useContext(ToastContext)
}
