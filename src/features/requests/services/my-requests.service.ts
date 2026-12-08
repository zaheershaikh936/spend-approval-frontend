import { API_BASE_URL } from '@/config/env'
import type { UserRequest } from '../types'

function authHeaders(): HeadersInit {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function fetchMyRequests(): Promise<UserRequest[]> {
  const res = await fetch(`${API_BASE_URL}/requests`, {
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
  })
  if (res.status === 401) throw new Error('UNAUTHORIZED')
  if (!res.ok) throw new Error('Failed to load your requests')
  return res.json()
}
