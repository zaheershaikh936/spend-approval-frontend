'use client'

import type { Control, FieldPath, FieldValues } from 'react-hook-form'
import { Controller } from 'react-hook-form'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { FieldWrapper } from './FieldWrapper'

export type SelectOption = { value: string; label: string }

type SelectFieldProps<T extends FieldValues> = {
  control: Control<T>
  name: FieldPath<T>
  label: string
  placeholder?: string
  options: SelectOption[]
  disabled?: boolean
  error?: string
  className?: string
}

export function SelectField<T extends FieldValues>({
  control, name, label, placeholder = 'Select…', options, disabled, error, className,
}: SelectFieldProps<T>) {
  return (
    <FieldWrapper id={name} label={label} error={error} className={className}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => {
          // base-ui Select.Value renders the raw value string, not the item label —
          // look up the label ourselves so the trigger shows the human-readable name.
          const displayLabel = options.find((o) => o.value === field.value)?.label
          return (
            <Select value={field.value ?? ''} onValueChange={field.onChange} disabled={disabled}>
              <SelectTrigger id={name} className="w-full" aria-invalid={!!error}>
                {displayLabel ? (
                  <SelectValue placeholder={placeholder}>{displayLabel}</SelectValue>
                ) : (
                  <SelectValue placeholder={placeholder} />
                )}
              </SelectTrigger>
              <SelectContent>
                {options.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )
        }}
      />
    </FieldWrapper>
  )
}
