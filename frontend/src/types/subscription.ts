export interface Subscription {
  id: number
  memberId: number
  planName: string
  startDate: string
  endDate: string
  price: string | number
  status: 'ACTIVE' | 'EXPIRED' | 'CANCELLED'
  Member?: { fullName: string; phone: string }
  createdAt: string
  updatedAt: string
}
