'use client'

import { Repeat, Pause, Play, Trash2, CalendarClock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useRecurring } from '../hooks/useRecurring'
import type { RecurringRequest } from '../types'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

function FrequencyBadge({ frequency }: { frequency: string }) {
  return (
    <span
      className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full"
      style={{ backgroundColor: '#eff6ff', color: '#2563eb' }}
    >
      <Repeat size={10} />
      {frequency === 'monthly' ? 'Monthly' : 'Quarterly'}
    </span>
  )
}

function RecurringCard({ item, onToggle, onDelete }: {
  item: RecurringRequest
  onToggle: (id: string, active: boolean) => void
  onDelete: (id: string) => void
}) {
  return (
    <div
      className="bg-white rounded-xl border px-4 py-4 flex flex-col gap-3"
      style={{ borderColor: item.active ? '#e2e8f0' : '#f1f5f9', opacity: item.active ? 1 : 0.6 }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1 min-w-0">
          <p className="text-sm font-semibold text-foreground truncate">{item.description}</p>
          <p className="text-xs text-muted-foreground truncate">{item.category_name}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-sm font-bold text-foreground">
            {item.currency} {item.amount.toLocaleString()}
          </span>
          <FrequencyBadge frequency={item.frequency} />
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <CalendarClock size={13} />
          <span>Next: <strong className="text-foreground">{formatDate(item.next_run_at)}</strong></span>
          {item.last_run_at && (
            <span className="text-slate-300 mx-1">·</span>
          )}
          {item.last_run_at && (
            <span>Last: {formatDate(item.last_run_at)}</span>
          )}
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 gap-1 text-xs text-muted-foreground hover:text-foreground"
            onClick={() => onToggle(item.id, !item.active)}
          >
            {item.active ? <Pause size={12} /> : <Play size={12} />}
            {item.active ? 'Pause' : 'Resume'}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-muted-foreground hover:text-red-500"
            onClick={() => onDelete(item.id)}
          >
            <Trash2 size={13} />
          </Button>
        </div>
      </div>
    </div>
  )
}

export function RecurringList() {
  const { items, isLoading, toggleRecurring, deleteRecurring } = useRecurring()

  if (isLoading) {
    return (
      <div className="flex flex-col gap-3">
        {[1, 2].map((i) => <Skeleton key={i} className="h-24 w-full rounded-xl" />)}
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-3 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-slate-100">
          <Repeat size={22} className="text-slate-400" />
        </div>
        <p className="text-sm font-semibold text-foreground">No recurring requests</p>
        <p className="text-xs text-muted-foreground max-w-xs">
          When creating a request, toggle "Make this recurring" to auto-submit it monthly or quarterly.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => (
        <RecurringCard
          key={item.id}
          item={item}
          onToggle={(id, active) => toggleRecurring({ id, active })}
          onDelete={deleteRecurring}
        />
      ))}
    </div>
  )
}
