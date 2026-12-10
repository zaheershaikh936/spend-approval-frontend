import { API_BASE_URL } from '@/config/env'
import type { RecurringCreate, RecurringRequest } from '../types'

function authHeaders() {
  const token = localStorage.getItem('token')
  return { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
}

export async function fetchRecurring(): Promise<RecurringRequest[]> {
  const res = await fetch(`${API_BASE_URL}/requests/recurring`, { headers: authHeaders() })
  if (res.status === 401) throw new Error('UNAUTHORIZED')
  if (!res.ok) throw new Error('Failed to load recurring requests')
  return res.json()
}

export async function createRecurring(data: RecurringCreate): Promise<RecurringRequest> {
  const res = await fetch(`${API_BASE_URL}/requests/recurring`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  })
  if (res.status === 401) throw new Error('UNAUTHORIZED')
  if (!res.ok) throw new Error('Failed to create recurring request')
  return res.json()
}

export async function toggleRecurring(id: string, active: boolean): Promise<RecurringRequest> {
  const res = await fetch(`${API_BASE_URL}/requests/recurring/${id}`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ active }),
  })
  if (res.status === 401) throw new Error('UNAUTHORIZED')
  if (!res.ok) throw new Error('Failed to update recurring request')
  return res.json()
}

export async function deleteRecurring(id: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/requests/recurring/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  })
  if (res.status === 401) throw new Error('UNAUTHORIZED')
  if (!res.ok) throw new Error('Failed to delete recurring request')
}
