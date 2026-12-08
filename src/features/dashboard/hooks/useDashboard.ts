'use client'

import { useQuery } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { fetchDashboard } from '../services/dashboard.service'

export function useDashboard() {
  const router = useRouter()
  const query = useQuery({
    queryKey: ['dashboard'],
    queryFn: fetchDashboard,
  })

  useEffect(() => {
    if (query.error instanceof Error && query.error.message === 'UNAUTHORIZED') {
      router.push('/sign-in')
    }
  }, [query.error, router])

  if (query.isLoading) return { status: 'loading' as const }
  if (query.isError && !(query.error instanceof Error && query.error.message === 'UNAUTHORIZED')) {
    return { status: 'error' as const, message: query.error instanceof Error ? query.error.message : 'Unknown error' }
  }
  if (query.data) return { status: 'success' as const, data: query.data }
  return { status: 'loading' as const }
}
