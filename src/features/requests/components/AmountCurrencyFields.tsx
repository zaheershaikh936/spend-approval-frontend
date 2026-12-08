'use client'

import type { UseFormRegister, Control, FieldErrors } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { FieldWrapper } from '@/components/form/FieldWrapper'
import { SelectField } from '@/components/form/SelectField'
import type { NewRequestFormValues } from '../hooks/useNewRequest'

type Props = {
  register: UseFormRegister<NewRequestFormValues>
  control: Control<NewRequestFormValues>
  errors: FieldErrors<NewRequestFormValues>
  currencies: string[]
  configLoading: boolean
}

export function AmountCurrencyFields({ register, control, errors, currencies, configLoading }: Props) {
  const currencyOptions = currencies.map((c) => ({ value: c, label: c }))

  return (
    <div className="grid grid-cols-2 gap-4">
      <FieldWrapper id="amount" label="Amount" error={errors.amount?.message}>
        <Input
          id="amount"
          type="text"
          inputMode="decimal"
          placeholder="0.00"
          aria-invalid={!!errors.amount}
          {...register('amount')}
        />
      </FieldWrapper>

      <SelectField
        control={control}
        name="currency"
        label="Currency"
        placeholder={configLoading ? 'Loading…' : 'Select…'}
        options={currencyOptions}
        disabled={configLoading || currencyOptions.length === 0}
        error={errors.currency?.message}
      />
    </div>
  )
}
