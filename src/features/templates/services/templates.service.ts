import { API_BASE_URL } from '@/config/env'
import type { RequestTemplate, TemplateCreate } from '../types'

function authHeaders() {
  const token = localStorage.getItem('token')
  return { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
}

export async function fetchTemplates(): Promise<RequestTemplate[]> {
  const res = await fetch(`${API_BASE_URL}/templates`, { headers: authHeaders() })
  if (res.status === 401) throw new Error('UNAUTHORIZED')
  if (!res.ok) throw new Error('Failed to load templates')
  return res.json()
}

export async function createTemplate(data: TemplateCreate): Promise<RequestTemplate> {
  const res = await fetch(`${API_BASE_URL}/templates`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  })
  if (res.status === 401) throw new Error('UNAUTHORIZED')
  if (!res.ok) throw new Error('Failed to save template')
  return res.json()
}

export async function deleteTemplate(id: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/templates/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  })
  if (res.status === 401) throw new Error('UNAUTHORIZED')
  if (!res.ok) throw new Error('Failed to delete template')
}
