'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import type { UseFormWatch, UseFormSetValue } from 'react-hook-form'
import type { NewRequestFormValues } from './useNewRequest'

const DRAFT_KEY = 'draft_request'
const DRAFT_TTL_MS = 7 * 24 * 60 * 60 * 1000

type DraftData = {
  values: Partial<NewRequestFormValues>
  savedAt: string
}

export function useDraftSaving(
  watch: UseFormWatch<NewRequestFormValues>,
  setValue: UseFormSetValue<NewRequestFormValues>,
) {
  const [hasDraft, setHasDraft] = useState(false)
  const [savedAt, setSavedAt] = useState<Date | null>(null)
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // On mount: check for a valid existing draft
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY)
      if (!raw) return
      const draft: DraftData = JSON.parse(raw)
      const age = Date.now() - new Date(draft.savedAt).getTime()
      if (age > DRAFT_TTL_MS) {
        localStorage.removeItem(DRAFT_KEY)
        return
      }
      const { values } = draft
      const hasContent = values.description || values.business_reason || values.amount
      if (!hasContent) return
      setHasDraft(true)
      setSavedAt(new Date(draft.savedAt))
    } catch {
      localStorage.removeItem(DRAFT_KEY)
    }
  }, [])

  // Auto-save on every form change, debounced 1s
  useEffect(() => {
    const subscription = watch((values) => {
      const hasContent = values.description || values.business_reason || values.amount
      if (!hasContent) return
      if (saveTimer.current) clearTimeout(saveTimer.current)
      saveTimer.current = setTimeout(() => {
        const draft: DraftData = {
          values: values as Partial<NewRequestFormValues>,
          savedAt: new Date().toISOString(),
        }
        localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
      }, 1000)
    })
    return () => {
      subscription.unsubscribe()
      if (saveTimer.current) clearTimeout(saveTimer.current)
    }
  }, [watch])

  const restore = useCallback(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY)
      if (!raw) return
      const { values } = JSON.parse(raw) as DraftData
      const fields: (keyof NewRequestFormValues)[] = [
        'description', 'business_reason', 'amount', 'currency',
        'category_id', 'project_id', 'trip_id',
      ]
      fields.forEach((field) => {
        const val = values[field]
        if (val) setValue(field, val)
      })
      setHasDraft(false)
    } catch {
      discard()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setValue])

  const discard = useCallback(() => {
    localStorage.removeItem(DRAFT_KEY)
    setHasDraft(false)
    setSavedAt(null)
  }, [])

  return { hasDraft, savedAt, restore, discard }
}
