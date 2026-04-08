import { api } from '@/lib/api'
import type { Subscription } from '@/types/subscription'
import type { SubscriptionFormValues } from '@/lib/schemas/subscription'

export const subscriptionService = {
  list: async () => {
    return api<{ subscriptions: Subscription[] }>('/subscriptions')
  },

  create: async (values: SubscriptionFormValues) => {
    return api('/subscriptions', {
      method: 'POST',
      body: JSON.stringify(values),
    })
  },

  update: async (id: number, values: Partial<SubscriptionFormValues>) => {
    return api(`/subscriptions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(values),
    })
  },

  delete: async (id: number) => {
    return api(`/subscriptions/${id}`, {
      method: 'DELETE',
    })
  },
}
