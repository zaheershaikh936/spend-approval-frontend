'use client'

import type { UseFormRegister, FieldErrors } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { FieldWrapper } from '@/components/form/FieldWrapper'
import type { NewRequestFormValues } from '../hooks/useNewRequest'

type Props = {
  register: UseFormRegister<NewRequestFormValues>
  errors: FieldErrors<NewRequestFormValues>
}

export function DescriptionFields({ register, errors }: Props) {
  return (
    <>
      <FieldWrapper
        id="description"
        label="What are you purchasing?"
        error={errors.description?.message}
      >
        <Input
          id="description"
          placeholder="e.g. MacBook Pro 14″ for design work"
          aria-invalid={!!errors.description}
          {...register('description')}
        />
      </FieldWrapper>

      <FieldWrapper
        id="business_reason"
        label="Business reason"
        error={errors.business_reason?.message}
      >
        <Textarea
          id="business_reason"
          placeholder="Explain why this purchase is needed and how it benefits the team…"
          className="min-h-24 resize-none"
          aria-invalid={!!errors.business_reason}
          {...register('business_reason')}
        />
      </FieldWrapper>
    </>
  )
}
