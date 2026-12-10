'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { DescriptionFields } from './DescriptionFields'
import { AmountCurrencyFields } from './AmountCurrencyFields'
import { CategoryProjectFields } from './CategoryProjectFields'
import { QuoteUpload } from './QuoteUpload'
import { FormStepper } from './FormStepper'
import { DraftBanner } from './DraftBanner'
import { TemplateSelect } from '@/features/templates/components/TemplateSelect'
import { SaveTemplateDialog } from '@/features/templates/components/SaveTemplateDialog'
import { useTemplates } from '@/features/templates/hooks/useTemplates'
import { useRecurring } from '@/features/recurring/hooks/useRecurring'
import type { Frequency } from '@/features/recurring/types'
import { useNewRequest } from '../hooks/useNewRequest'
import { useRequestConfig } from '../hooks/useRequestConfig'
import { useDraftSaving } from '../hooks/useDraftSaving'
import { ChevronLeft, ChevronRight, FileText, DollarSign, Tag, Paperclip, Repeat } from 'lucide-react'
import { useAiDescribe } from '@/features/ai/hooks/useAiDescribe'
import { QualityScoreCard } from '@/features/ai/components/QualityScoreCard'

const STEPS = [
  {
    label: 'Request Details',
    icon: <FileText size={22} strokeWidth={1.75} />,
  },
  {
    label: 'Amount & Currency',
    icon: <DollarSign size={22} strokeWidth={1.75} />,
  },
  {
    label: 'Category',
    icon: <Tag size={22} strokeWidth={1.75} />,
  },
  {
    label: 'Attachments',
    icon: <Paperclip size={22} strokeWidth={1.75} />,
  },
]

type StepField = (keyof import('../hooks/useNewRequest').NewRequestFormValues)[]

const STEP_FIELDS: StepField[] = [
  ['description', 'business_reason'],
  ['amount', 'currency'],
  ['category_id'],
  [],
]

export function NewRequestForm() {
  const [step, setStep] = useState(0)
  const [isRecurring, setIsRecurring] = useState(false)
  const [frequency, setFrequency] = useState<Frequency>('monthly')
  const discardRef = useRef<() => void>(() => {})
  const recurringValuesRef = useRef<null | { description: string; business_reason: string; amount: string; currency: string; category_id: string; project_id?: string; trip_id?: string }>(null)

  const { createRecurring } = useRecurring()
  const { expandDescription, isLoading: isAiLoading } = useAiDescribe()

  const { form, isSubmitting, quoteFile, setQuoteFile, onSubmit } = useNewRequest(() => {
    if (isRecurring && recurringValuesRef.current) {
      const v = recurringValuesRef.current
      createRecurring({
        description: v.description,
        business_reason: v.business_reason,
        amount: Number(v.amount),
        currency: v.currency,
        category_id: v.category_id,
        project_id: v.project_id,
        trip_id: v.trip_id,
        frequency,
      })
    }
    setStep(0)
    discardRef.current()
  })

  const { hasDraft, savedAt, restore, discard } = useDraftSaving(form.watch, form.setValue)
  discardRef.current = discard

  const { templates, saveTemplate, isSaving: isSavingTemplate, deleteTemplate } = useTemplates()

  const { register, control, watch, trigger, formState: { errors } } = form
  const configState = useRequestConfig()

  const config = configState.status === 'success' ? configState.data : null
  const configLoading = configState.status === 'loading'
  const selectedCategoryId = watch('category_id')
  const selectedCategory = config?.categories.find((c) => c.id === selectedCategoryId)

  function loadTemplate(t: import('@/features/templates/types').RequestTemplate) {
    form.setValue('description', t.description)
    form.setValue('business_reason', t.business_reason)
    form.setValue('amount', String(t.amount))
    form.setValue('currency', t.currency)
    form.setValue('category_id', t.category_id)
    if (t.project_id) form.setValue('project_id', t.project_id)
    if (t.trip_id) form.setValue('trip_id', t.trip_id)
    setStep(0)
  }

  async function handleAiWrite() {
    const description = form.getValues('description')
    if (!description || description.trim().length < 3) return
    const categoryId = form.getValues('category_id')
    const category = config?.categories.find((c) => c.id === categoryId)?.name
    const result = await expandDescription(description.trim(), category)
    if (result) {
      form.setValue('description', result.description, { shouldValidate: true })
      form.setValue('business_reason', result.business_reason, { shouldValidate: true })
    }
  }

  async function goNext() {
    const fields = STEP_FIELDS[step]
    if (fields.length > 0) {
      const valid = await trigger(fields)
      if (!valid) return
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1))
  }

  function goBack() {
    setStep((s) => Math.max(s - 1, 0))
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Draft restore banner */}
      {hasDraft && (
        <DraftBanner
          savedAt={savedAt}
          onRestore={restore}
          onDiscard={discard}
        />
      )}

      {/* Template selector — only shown when templates exist */}
      {templates.length > 0 && (
        <div className="flex items-center gap-2">
          <TemplateSelect
            templates={templates}
            onLoad={loadTemplate}
            onDelete={deleteTemplate}
          />
        </div>
      )}

      {/* Stepper */}
      <FormStepper steps={STEPS} currentStep={step} />

      {/* Form content */}
      <form onSubmit={(e) => {
        if (step < STEPS.length - 1) { e.preventDefault(); return }
        // Snapshot values before async submit resets the form
        recurringValuesRef.current = {
          description: form.getValues('description'),
          business_reason: form.getValues('business_reason'),
          amount: form.getValues('amount'),
          currency: form.getValues('currency'),
          category_id: form.getValues('category_id'),
          project_id: form.getValues('project_id'),
          trip_id: form.getValues('trip_id'),
        }
        onSubmit(e)
      }} noValidate>
        <div className="flex flex-col gap-5 min-h-[280px]">
          {step === 0 && (
            <DescriptionFields
              register={register}
              errors={errors}
              onAiWrite={handleAiWrite}
              isAiLoading={isAiLoading}
            />
          )}

          {step === 1 && (
            <AmountCurrencyFields
              register={register}
              control={control}
              errors={errors}
              currencies={config?.currencies ?? []}
              configLoading={configLoading}
            />
          )}

          {step === 2 && (
            <CategoryProjectFields
              control={control}
              errors={errors}
              config={config}
              configLoading={configLoading}
              selectedCategory={selectedCategory}
            />
          )}

          {step === 3 && (
            <div className="flex flex-col gap-5">
              <QualityScoreCard
                input={{
                  description: watch('description') ?? '',
                  business_reason: watch('business_reason') ?? '',
                  amount: Number(watch('amount') ?? 0),
                  currency: watch('currency') ?? 'USD',
                  category: config?.categories.find((c) => c.id === watch('category_id'))?.name,
                }}
              />
              <QuoteUpload file={quoteFile} onChange={setQuoteFile} />

              {/* Recurring toggle */}
              <div className="rounded-xl border border-slate-100 px-4 py-3 flex flex-col gap-3">
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <div className="flex items-center gap-2">
                    <Repeat size={15} className="text-slate-500" />
                    <span className="text-sm font-medium text-foreground">Make this recurring</span>
                  </div>
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-primary cursor-pointer"
                    checked={isRecurring}
                    onChange={(e) => setIsRecurring(e.target.checked)}
                  />
                </label>
                {isRecurring && (
                  <div className="flex items-center gap-2 pl-5">
                    <span className="text-xs text-muted-foreground">Repeat</span>
                    {(['monthly', 'quarterly'] as Frequency[]).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFrequency(f)}
                        className="text-xs px-3 py-1 rounded-full border transition-colors"
                        style={{
                          backgroundColor: frequency === f ? '#2563eb' : 'transparent',
                          color: frequency === f ? '#fff' : '#64748b',
                          borderColor: frequency === f ? '#2563eb' : '#e2e8f0',
                        }}
                      >
                        {f.charAt(0).toUpperCase() + f.slice(1)}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div
                className="rounded-xl px-4 py-3 text-sm"
                style={{ backgroundColor: '#f0fdf4', color: '#16a34a' }}
              >
                <p className="font-semibold mb-0.5">Ready to submit?</p>
                <p className="text-xs" style={{ color: '#15803d' }}>
                  Your request will be sent to your manager for review.
                  {isRecurring && ` A new request will auto-submit every ${frequency === 'quarterly' ? '3 months' : 'month'}.`}
                </p>
              </div>
              {errors.root && (
                <p role="alert" className="text-sm text-destructive">{errors.root.message}</p>
              )}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-6 mt-2 border-t border-slate-100">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={goBack}
            disabled={step === 0}
            className="gap-1.5"
          >
            <ChevronLeft size={16} />
            Back
          </Button>

          <div className="flex items-center gap-1.5">
            {STEPS.map((_, i) => (
              <span
                key={i}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: i === step ? 20 : 6,
                  height: 6,
                  backgroundColor: i < step ? '#16a34a' : i === step ? '#2563eb' : '#e2e8f0',
                }}
              />
            ))}
          </div>

          {step < STEPS.length - 1 ? (
            <Button type="button" size="sm" onClick={goNext} className="gap-1.5">
              Next
              <ChevronRight size={16} />
            </Button>
          ) : (
            <div className="flex items-center gap-2">
              <SaveTemplateDialog
                formValues={{
                  description: watch('description'),
                  business_reason: watch('business_reason'),
                  amount: Number(watch('amount')),
                  currency: watch('currency'),
                  category_id: watch('category_id'),
                  project_id: watch('project_id'),
                  trip_id: watch('trip_id'),
                }}
                onSave={saveTemplate}
                isSaving={isSavingTemplate}
              />
              <Button type="submit" size="sm" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting…' : 'Submit request'}
              </Button>
            </div>
          )}
        </div>
      </form>
    </div>
  )
}
