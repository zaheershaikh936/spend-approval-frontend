'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { markRequestAsPaid } from '../services/finance.service'

type Props = { id: string; onPaid: (id: string) => void }

export function MarkAsPaidButton({ id, onPaid }: Props) {
  const [state, setState] = useState<'idle' | 'confirm' | 'loading'>('idle')
  const [error, setError] = useState<string | null>(null)

  async function handleConfirm() {
    setState('loading')
    try {
      await markRequestAsPaid(id)
      onPaid(id)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to mark as paid')
      setState('idle')
    }
  }

  if (state === 'confirm') {
    return (
      <span className="flex items-center gap-2">
        <Button size="sm" onClick={handleConfirm}>Yes, mark paid</Button>
        <button
          onClick={() => setState('idle')}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          Cancel
        </button>
      </span>
    )
  }

  return (
    <span className="flex flex-col gap-1">
      <Button
        size="sm"
        variant="outline"
        onClick={() => { setState('confirm'); setError(null) }}
      >
        Mark as paid
      </Button>
      {error && <span className="text-xs text-destructive">{error}</span>}
    </span>
  )
}
