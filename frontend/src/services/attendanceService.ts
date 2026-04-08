import { api } from '@/lib/api'

export interface AttendanceDashboard {
  checkInsToday: number
  recentCheckIns: {
    id: number
    checkInTime: string
    Member?: { fullName: string; phone: string }
  }[]
}

export const attendanceService = {
  getDashboard: async () => {
    return api<AttendanceDashboard>('/attendance/dashboard')
  },

  checkIn: async (code: string) => {
    return api('/attendance/check-in', {
      method: 'POST',
      body: JSON.stringify({ code }),
    })
  },
}
