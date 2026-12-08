import { API_BASE_URL } from '@/config/env'
import type { InboxRequest } from '../types'

function authHeaders(): HeadersInit {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function fetchInbox(): Promise<InboxRequest[]> {
  const res = await fetch(`${API_BASE_URL}/inbox`, {
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
  })
  if (res.status === 401) throw new Error('UNAUTHORIZED')
  if (!res.ok) throw new Error('Failed to load inbox')
  return res.json()
}

export async function approveRequest(id: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/requests/${id}/approve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.detail ?? 'Approval failed')
  }
}

export async function rejectRequest(id: string, reason: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/requests/${id}/reject`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify({ reason }),
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.detail ?? 'Rejection failed')
  }
}
