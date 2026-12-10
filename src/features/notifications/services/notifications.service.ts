import { API_BASE_URL } from '@/config/env'
import type { Notification } from '../types'

function authHeaders(): HeadersInit {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function fetchNotifications(): Promise<Notification[]> {
  const res = await fetch(`${API_BASE_URL}/notifications`, {
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
  })
  if (res.status === 401) throw new Error('UNAUTHORIZED')
  if (!res.ok) return []
  return res.json()
}

export async function markRead(id: string): Promise<void> {
  await fetch(`${API_BASE_URL}/notifications/${id}/read`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
  })
}

export async function markAllRead(): Promise<void> {
  await fetch(`${API_BASE_URL}/notifications/read-all`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
  })
}
