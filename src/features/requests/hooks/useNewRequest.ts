'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import { submitRequest } from '../services/request.service'

const schema = z.object({
  description: z.string().min(5, 'At least 5 characters').max(200, 'Max 200 characters'),
  business_reason: z.string().min(10, 'Please explain why this purchase is needed').max(1000),
  amount: z
    .string()
    .min(1, 'Enter an amount')
    .refine((v) => !isNaN(Number(v)) && Number(v) > 0, 'Enter a valid amount greater than 0'),
  currency: z.string().min(1, 'Select a currency'),
  category_id: z.string().min(1, 'Select a category'),
  project_id: z.string().optional(),
  trip_id: z.string().optional(),
})

export type NewRequestFormValues = z.infer<typeof schema>

export function useNewRequest(onReset?: () => void) {
  const router = useRouter()
  const [quoteFile, setQuoteFile] = useState<File | null>(null)

  const form = useForm<NewRequestFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { description: '', business_reason: '', amount: '', currency: '', category_id: '' },
  })

  const mutation = useMutation({
    mutationFn: (values: NewRequestFormValues) =>
      submitRequest({ ...values, quote: quoteFile ?? undefined }),
    onSuccess: () => {
      toast.success('Request submitted — your manager will be notified.')
      form.reset()
      setQuoteFile(null)
      onReset?.()
      router.push('/requests')
    },
    onError: (err) => {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        router.push('/sign-in')
        return
      }
      form.setError('root', {
        message: err instanceof Error ? err.message : 'Submission failed. Please try again.',
      })
    },
  })

  return {
    form,
    isSubmitting: mutation.isPending,
    quoteFile,
    setQuoteFile,
    onSubmit: form.handleSubmit((values) => mutation.mutate(values)),
  }
}
