'use client'

import { useState } from 'react'
import { API_BASE_URL } from '@/config/env'

function authHeaders(): Record<string, string> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export type QualityScoreResult = {
  score: number       // 1-10
  verdict: 'good' | 'needs_work' | 'poor'
  feedback: string[]
}

export type ScoreRequestInput = {
  description: string
  business_reason: string
  amount: number
  currency: string
  category?: string
}

export function useQualityScore() {
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<QualityScoreResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function scoreRequest(input: ScoreRequestInput): Promise<void> {
    setIsLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_BASE_URL}/ai/score-request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify(input),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.detail ?? 'Score request failed')
      }
      const data: QualityScoreResult = await res.json()
      setResult(data)
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Score request failed')
    } finally {
      setIsLoading(false)
    }
  }

  function reset() {
    setResult(null)
    setError(null)
  }

  return { scoreRequest, isLoading, result, error, reset }
}
