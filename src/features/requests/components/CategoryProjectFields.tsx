'use client'

import type { Control, FieldErrors } from 'react-hook-form'
import { SelectField } from '@/components/form/SelectField'
import type { NewRequestFormValues } from '../hooks/useNewRequest'
import type { RequestConfig, Category } from '../types'

type Props = {
  control: Control<NewRequestFormValues>
  errors: FieldErrors<NewRequestFormValues>
  config: RequestConfig | null
  configLoading: boolean
  selectedCategory: Category | undefined
}

export function CategoryProjectFields({
  control, errors, config, configLoading, selectedCategory,
}: Props) {
  const categoryOptions = (config?.categories ?? []).map((c) => ({ value: c.id, label: c.name }))
  const projectOptions = (config?.projects ?? []).map((p) => ({ value: p.id, label: p.name }))
  const tripOptions = (config?.trips ?? []).map((t) => ({
    value: t.id,
    label: t.destination ? `${t.name} — ${t.destination}` : t.name,
  }))

  return (
    <>
      <SelectField
        control={control}
        name="category_id"
        label="Category"
        placeholder={configLoading ? 'Loading…' : 'Select a category'}
        options={categoryOptions}
        disabled={configLoading}
        error={errors.category_id?.message}
      />

      {selectedCategory?.requires_project && (
        <SelectField
          control={control}
          name="project_id"
          label="IT project"
          placeholder="Select a project"
          options={projectOptions}
          error={errors.project_id?.message}
        />
      )}

      {selectedCategory?.requires_trip && (
        <SelectField
          control={control}
          name="trip_id"
          label="Travel trip"
          placeholder="Select a trip"
          options={tripOptions}
          error={errors.trip_id?.message}
        />
      )}
    </>
  )
}
