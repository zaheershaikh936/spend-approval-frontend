import { API_BASE_URL } from '@/config/env'
import type { DashboardData } from '../types'

function authHeaders(): HeadersInit {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function fetchDashboard(): Promise<DashboardData> {
  const res = await fetch(`${API_BASE_URL}/dashboard`, {
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
  })

  if (res.status === 401) throw new Error('UNAUTHORIZED')
  if (!res.ok) throw new Error('Failed to load dashboard')

  return res.json()
}
