import { API_BASE_URL } from '@/config/env'

export type OverdueRequest = {
  id: string
  description: string
  requester_name: string
  amount: number
  currency: string
  submitted_at: string
  hours_overdue: number
}

export type SLAData = {
  overdue_count: number
  sla_hours: number
  requests: OverdueRequest[]
}

function authHeaders(): HeadersInit {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function fetchSLA(): Promise<SLAData | null> {
  const res = await fetch(`${API_BASE_URL}/requests/overdue`, {
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
  })
  if (res.status === 401 || res.status === 403) return null
  if (!res.ok) return null
  return res.json()
}
