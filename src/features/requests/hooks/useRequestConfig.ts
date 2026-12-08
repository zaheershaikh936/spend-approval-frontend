'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchRequestConfig } from '../services/request-config.service'

export function useRequestConfig() {
  const query = useQuery({
    queryKey: ['request-config'],
    queryFn: fetchRequestConfig,
    staleTime: 5 * 60_000,
  })

  if (query.isLoading) return { status: 'loading' as const }
  if (query.isError) {
    return { status: 'error' as const, message: query.error instanceof Error ? query.error.message : 'Unknown error' }
  }
  if (query.data) return { status: 'success' as const, data: query.data }
  return { status: 'loading' as const }
}
