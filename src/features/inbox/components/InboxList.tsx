'use client'

import { Skeleton } from '@/components/ui/skeleton'
import { InboxCard } from './InboxCard'
import { useInbox } from '../hooks/useInbox'
import { CheckCircle2, Inbox } from 'lucide-react'

function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="rounded-2xl border border-slate-100 bg-white overflow-hidden shadow-sm">
          <div className="h-1 bg-slate-100" />
          <div className="p-5 space-y-4">
            <div className="flex justify-between gap-4">
              <div className="flex items-center gap-3">
                <Skeleton className="w-10 h-10 rounded-xl" />
                <div className="space-y-1.5">
                  <Skeleton className="h-3.5 w-28" />
                  <Skeleton className="h-2.5 w-16" />
                </div>
              </div>
              <div className="space-y-1.5 items-end flex flex-col">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-4 w-16 rounded-full" />
              </div>
            </div>
            <Skeleton className="h-14 w-full rounded-xl" />
            <div className="flex gap-2">
              <Skeleton className="h-9 flex-1 rounded-xl" />
              <Skeleton className="h-9 flex-1 rounded-xl" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)' }}
      >
        <CheckCircle2 size={30} style={{ color: '#16a34a' }} strokeWidth={1.5} />
      </div>
      <div className="text-center">
        <p className="text-base font-bold" style={{ color: '#0f172a' }}>You&apos;re all caught up!</p>
        <p className="text-sm mt-1 max-w-xs" style={{ color: '#64748b' }}>
          No requests are waiting for your decision right now.
        </p>
      </div>
    </div>
  )
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-5 py-8 text-center">
      <p className="text-sm font-medium text-destructive">Could not load your inbox</p>
      <p className="mt-1 text-xs text-muted-foreground">{message}</p>
    </div>
  )
}

export function InboxList() {
  const { state, removeItem } = useInbox()

  if (state.status === 'loading') return <LoadingSkeleton />
  if (state.status === 'error') return <ErrorState message={state.message} />
  if (state.data.length === 0) return <EmptyState />

  return (
    <div className="flex flex-col gap-5">
      {/* Count header */}
      <div className="flex items-center gap-2">
        <div
          className="w-6 h-6 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: '#eff6ff' }}
        >
          <Inbox size={13} style={{ color: '#2563eb' }} />
        </div>
        <span className="text-sm font-semibold" style={{ color: '#0f172a' }}>
          {state.data.length} request{state.data.length !== 1 ? 's' : ''} awaiting approval
        </span>
        <span
          className="text-[11px] font-bold px-1.5 py-0.5 rounded-full"
          style={{ backgroundColor: '#2563eb', color: '#fff' }}
        >
          {state.data.length}
        </span>
      </div>

      {/* Grid of cards — overdue floated to top */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[...state.data]
          .sort((a, b) => {
            const aOverdue = Date.now() - new Date(a.submitted_at).getTime() > 24 * 3_600_000
            const bOverdue = Date.now() - new Date(b.submitted_at).getTime() > 24 * 3_600_000
            if (aOverdue && !bOverdue) return -1
            if (!aOverdue && bOverdue) return 1
            return new Date(a.submitted_at).getTime() - new Date(b.submitted_at).getTime()
          })
          .map((req, i) => (
            <InboxCard key={req.id} request={req} onDone={removeItem} index={i} />
          ))}
      </div>
    </div>
  )
}
