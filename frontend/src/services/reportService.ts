import { api } from '@/lib/api'

export interface FinanceReport {
  revenue: number
  expenses: number
  profit: number
}

export interface MemberStatsReport {
  totalMembers: number
  activeMembers: number
  newLast30Days: number
  activeSubscriptions: number
}

export interface AttendanceReport {
  totalCheckIns: number
  uniqueMembers: number
  avgCheckInsPerDay: number
  daily: { d: string; visits: number }[]
}

export const reportService = {
  getFinance: async (from: string, to: string) => {
    return api<FinanceReport>(`/reports/finance?from=${from}&to=${to}`)
  },

  getMemberStats: async () => {
    return api<MemberStatsReport>('/reports/members')
  },

  getAttendance: async (from: string, to: string) => {
    return api<AttendanceReport>(`/reports/attendance?from=${from}&to=${to}`)
  },
}
