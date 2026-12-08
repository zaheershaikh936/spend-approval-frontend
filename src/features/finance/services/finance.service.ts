import { API_BASE_URL } from '@/config/env'
import type { FinanceRequest } from '../types'

function authHeaders(): HeadersInit {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function fetchFinanceRequests(): Promise<FinanceRequest[]> {
  const res = await fetch(`${API_BASE_URL}/finance/requests`, {
    headers: authHeaders(),
  })
  if (!res.ok) throw new Error(`Failed to load requests (${res.status})`)
  return res.json()
}

export async function markRequestAsPaid(id: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/requests/${id}/pay`, {
    method: 'POST',
    headers: authHeaders(),
  })
  if (!res.ok) throw new Error(`Failed to mark as paid (${res.status})`)
}
