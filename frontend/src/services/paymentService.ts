import { api } from '@/lib/api'
import type { PaymentFormValues } from '@/lib/schemas/payment'

export interface Payment {
  id: number
  memberId: number
  amount: string | number
  paymentDate: string
  method: string
  Member?: { fullName: string }
}

export const paymentService = {
  list: async () => {
    return api<{ payments: Payment[] }>('/payments')
  },

  create: async (values: PaymentFormValues) => {
    return api('/payments', {
      method: 'POST',
      body: JSON.stringify(values),
    })
  },
}
