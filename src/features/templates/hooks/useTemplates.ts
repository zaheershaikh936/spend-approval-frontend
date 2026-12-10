'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { fetchTemplates, createTemplate, deleteTemplate } from '../services/templates.service'
import type { TemplateCreate } from '../types'

export function useTemplates() {
  const router = useRouter()
  const qc = useQueryClient()

  const query = useQuery({
    queryKey: ['templates'],
    queryFn: fetchTemplates,
    staleTime: 60_000,
  })

  const saveMutation = useMutation({
    mutationFn: (data: TemplateCreate) => createTemplate(data),
    onSuccess: (template) => {
      qc.invalidateQueries({ queryKey: ['templates'] })
      toast.success(`Template "${template.name}" saved`)
    },
    onError: (err) => {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        router.push('/sign-in')
        return
      }
      toast.error('Failed to save template')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteTemplate(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['templates'] })
      toast.success('Template deleted')
    },
    onError: () => toast.error('Failed to delete template'),
  })

  return {
    templates: query.data ?? [],
    isLoading: query.isLoading,
    saveTemplate: saveMutation.mutate,
    isSaving: saveMutation.isPending,
    deleteTemplate: deleteMutation.mutate,
  }
}
