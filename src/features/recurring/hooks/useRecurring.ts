'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { fetchRecurring, createRecurring, toggleRecurring, deleteRecurring } from '../services/recurring.service'
import type { RecurringCreate } from '../types'

export function useRecurring() {
  const router = useRouter()
  const qc = useQueryClient()

  const query = useQuery({
    queryKey: ['recurring'],
    queryFn: fetchRecurring,
    staleTime: 60_000,
  })

  const createMutation = useMutation({
    mutationFn: (data: RecurringCreate) => createRecurring(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['recurring'] })
      qc.invalidateQueries({ queryKey: ['my-requests'] })
      toast.success('Recurring request set up — first request submitted')
    },
    onError: (err) => {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') { router.push('/sign-in'); return }
      toast.error('Failed to create recurring request')
    },
  })

  const toggleMutation = useMutation({
    mutationFn: ({ id, active }: { id: string; active: boolean }) => toggleRecurring(id, active),
    onSuccess: (_, { active }) => {
      qc.invalidateQueries({ queryKey: ['recurring'] })
      toast.success(active ? 'Recurring request resumed' : 'Recurring request paused')
    },
    onError: () => toast.error('Failed to update'),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteRecurring(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['recurring'] })
      toast.success('Recurring request cancelled')
    },
    onError: () => toast.error('Failed to cancel'),
  })

  return {
    items: query.data ?? [],
    isLoading: query.isLoading,
    createRecurring: createMutation.mutate,
    isCreating: createMutation.isPending,
    toggleRecurring: toggleMutation.mutate,
    deleteRecurring: deleteMutation.mutate,
  }
}
