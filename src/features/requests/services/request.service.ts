import { API_BASE_URL } from '@/config/env'

export type SubmitRequestPayload = {
  description: string
  business_reason: string
  amount: string
  currency: string
  category_id: string
  project_id?: string
  trip_id?: string
  quote?: File
}

function authHeaders(): Record<string, string> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function submitRequest(payload: SubmitRequestPayload): Promise<{ id: string }> {
  const body = new FormData()
  body.append('description', payload.description)
  body.append('business_reason', payload.business_reason)
  body.append('amount', payload.amount)
  body.append('currency', payload.currency)
  body.append('category_id', payload.category_id)
  if (payload.project_id) body.append('project_id', payload.project_id)
  if (payload.trip_id) body.append('trip_id', payload.trip_id)
  if (payload.quote) body.append('quote', payload.quote)

  const res = await fetch(`${API_BASE_URL}/requests`, {
    method: 'POST',
    headers: authHeaders(),
    body,
  })

  if (res.status === 401) throw new Error('UNAUTHORIZED')
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.detail ?? 'Failed to submit request')
  }

  return res.json()
}
