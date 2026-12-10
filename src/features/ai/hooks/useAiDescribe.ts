'use client'

import { useState } from 'react'
import { API_BASE_URL } from '@/config/env'

function authHeaders(): Record<string, string> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export type AiDescribeResult = {
  description: string
  business_reason: string
}

export function useAiDescribe() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function expandDescription(description: string, category?: string): Promise<AiDescribeResult | null> {
    setIsLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_BASE_URL}/ai/expand-description`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify({ description, category: category ?? '' }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.detail ?? 'AI request failed')
      }
      return await res.json()
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'AI request failed')
      return null
    } finally {
      setIsLoading(false)
    }
  }

  return { expandDescription, isLoading, error }
}
