import type { Subscription } from './subscription'
import type { Payment } from '../services/paymentService'

export interface Member {
  id: number
  fullName: string
  phone: string
  email?: string
  age?: number
  gender?: string
  status: 'ACTIVE' | 'INACTIVE'
  createdAt: string
  updatedAt: string
}

export interface MemberDetail extends Member {
  Subscriptions?: Subscription[]
  Attendances?: {
    id: number
    checkInTime: string
    checkOutTime?: string
  }[]
  Payments?: Payment[]
}
