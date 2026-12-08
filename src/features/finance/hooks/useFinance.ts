'use client'

import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { fetchFinanceRequests } from '../services/finance.service'
import type { FinanceRequest } from '../types'

export function useFinance() {
  const router = useRouter()
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['finance-requests'],
    queryFn: fetchFinanceRequests,
  })

  useEffect(() => {
    if (query.error instanceof Error && query.error.message.includes('401')) {
      router.push('/sign-in')
    }
  }, [query.error, router])

  function markAsPaid(id: string) {
    queryClient.setQueryData<FinanceRequest[]>(['finance-requests'], (prev) =>
      prev
        ? prev.map((r) =>
            r.id === id ? { ...r, status: 'paid' as const, paid_at: new Date().toISOString() } : r
          )
        : []
    )
  }

  if (query.isLoading) return { state: { status: 'loading' as const }, markAsPaid }
  if (query.isError) {
    return {
      state: { status: 'error' as const, message: query.error instanceof Error ? query.error.message : 'Unknown error' },
      markAsPaid,
    }
  }
  if (query.data) return { state: { status: 'success' as const, data: query.data }, markAsPaid }
  return { state: { status: 'loading' as const }, markAsPaid }
}
