'use client'

import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { fetchInbox } from '../services/inbox.service'
import type { InboxRequest } from '../types'

export function useInbox() {
  const router = useRouter()
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['inbox'],
    queryFn: fetchInbox,
  })

  useEffect(() => {
    if (query.error instanceof Error && query.error.message === 'UNAUTHORIZED') {
      router.push('/sign-in')
    }
  }, [query.error, router])

  function removeItem(id: string) {
    queryClient.setQueryData<InboxRequest[]>(['inbox'], (prev) =>
      prev ? prev.filter((r) => r.id !== id) : []
    )
  }

  if (query.isLoading) return { state: { status: 'loading' as const }, removeItem }
  if (query.isError && !(query.error instanceof Error && query.error.message === 'UNAUTHORIZED')) {
    return {
      state: { status: 'error' as const, message: query.error instanceof Error ? query.error.message : 'Unknown error' },
      removeItem,
    }
  }
  if (query.data) return { state: { status: 'success' as const, data: query.data }, removeItem }
  return { state: { status: 'loading' as const }, removeItem }
}
