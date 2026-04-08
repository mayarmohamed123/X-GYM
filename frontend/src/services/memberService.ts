import { api } from '@/lib/api'
import type { Member, MemberDetail } from '@/types/member'
import type { MemberFormValues } from '@/lib/schemas/member'

export interface MemberListResponse {
  members: Member[]
  total: number
  page: number
  pageSize: number
}

export const memberService = {
  list: async (page = 1, pageSize = 15, search = '') => {
    return api<MemberListResponse>(
      `/members?page=${page}&pageSize=${pageSize}&search=${encodeURIComponent(search)}`
    )
  },

  get: async (id: number) => {
    return api<{ member: MemberDetail }>(`/members/${id}`)
  },

  create: async (values: MemberFormValues) => {
    return api('/members', {
      method: 'POST',
      body: JSON.stringify(values),
    })
  },

  update: async (id: number, values: Partial<MemberFormValues>) => {
    return api(`/members/${id}`, {
      method: 'PUT',
      body: JSON.stringify(values),
    })
  },

  delete: async (id: number) => {
    return api(`/members/${id}`, {
      method: 'DELETE',
    })
  },
}
