import { API_BASE_URL } from '@/config/env'
import type { RequestConfig } from '../types'

function authHeaders(): HeadersInit {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function fetchRequestConfig(): Promise<RequestConfig> {
  const res = await fetch(`${API_BASE_URL}/config/request-form`, {
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
  })
  if (!res.ok) throw new Error('Failed to load form options')
  return res.json()
}
