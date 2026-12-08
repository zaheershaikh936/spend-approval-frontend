import { API_BASE_URL } from '@/config/env'
import type { SignInFormValues } from '../types'

export async function signIn(values: SignInFormValues): Promise<{ token: string }> {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  })

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.detail ?? 'Invalid email or password')
  }

  return res.json()
}
