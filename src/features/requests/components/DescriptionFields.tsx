'use client'

import { useState } from 'react'
import { Loader2, Sparkles } from 'lucide-react'
import type { UseFormRegister, FieldErrors } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { FieldWrapper } from '@/components/form/FieldWrapper'
import type { NewRequestFormValues } from '../hooks/useNewRequest'

type Props = {
  register: UseFormRegister<NewRequestFormValues>
  errors: FieldErrors<NewRequestFormValues>
  onAiWrite?: () => void
  isAiLoading?: boolean
}

export function DescriptionFields({ register, errors, onAiWrite, isAiLoading }: Props) {
  const [showTip, setShowTip] = useState(false)

  return (
    <>
      <FieldWrapper
        id="description"
        label="What are you purchasing?"
        error={errors.description?.message}
      >
        <div className="flex flex-col gap-1.5">
          <Input
            id="description"
            placeholder="e.g. laptop for the design team, office chairs for new hires…"
            aria-invalid={!!errors.description}
            {...register('description')}
          />
          {onAiWrite && (
            <div className="relative self-start">
              <button
                type="button"
                onClick={onAiWrite}
                disabled={isAiLoading}
                onMouseEnter={() => setShowTip(true)}
                onMouseLeave={() => setShowTip(false)}
                onFocus={() => setShowTip(true)}
                onBlur={() => setShowTip(false)}
                className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg transition-colors disabled:opacity-60"
                style={{ color: '#7c3aed', backgroundColor: '#f5f3ff' }}
                onMouseEnterCapture={(e) => { if (!isAiLoading) (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#ede9fe' }}
                onMouseLeaveCapture={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#f5f3ff' }}
              >
                {isAiLoading
                  ? <><Loader2 size={12} className="animate-spin" /> Writing with AI…</>
                  : <><Sparkles size={12} /> Write with AI</>
                }
              </button>

              {/* Tooltip */}
              {showTip && !isAiLoading && (
                <div
                  className="absolute left-0 bottom-full mb-2 z-50 w-64 rounded-xl px-3 py-2.5 shadow-lg text-xs leading-relaxed pointer-events-none"
                  style={{ backgroundColor: '#1e1b4b', color: '#e0e7ff' }}
                >
                  <p className="font-semibold mb-1" style={{ color: '#a5b4fc' }}>✨ How it works</p>
                  <p>Type a short description above — even a few words like <span className="italic">"laptop for dev team"</span> — then click this button.</p>
                  <p className="mt-1">AI will expand it into a full professional description and business justification for you.</p>
                  {/* Arrow */}
                  <span
                    className="absolute left-4 top-full"
                    style={{
                      borderLeft: '6px solid transparent',
                      borderRight: '6px solid transparent',
                      borderTop: '6px solid #1e1b4b',
                      width: 0,
                      height: 0,
                      display: 'block',
                    }}
                  />
                </div>
              )}
            </div>
          )}
        </div>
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
