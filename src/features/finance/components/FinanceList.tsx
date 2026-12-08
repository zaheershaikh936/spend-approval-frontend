'use client'

import { Skeleton } from '@/components/ui/skeleton'
import { FinanceFilters } from './FinanceFilters'
import { FinanceTable } from './FinanceTable'
import { FinanceCard } from './FinanceCard'
import { useFinance } from '../hooks/useFinance'
import { useFinanceFilters } from '../hooks/useFinanceFilters'

function LoadingSkeleton() {
  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-7 w-28 rounded-md" />)}
      </div>
      <div className="rounded-xl border border-border">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-5 py-3.5 border-b border-border last:border-0">
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-16" />
          </div>
        ))}
      </div>
    </div>
  )
}

function EmptyState({ hasFilters }: { hasFilters: boolean }) {
  return (
    <div className="rounded-xl border border-dashed border-border py-16 text-center">
      <p className="text-sm font-medium text-foreground">
        {hasFilters ? 'No requests match your filters' : 'No requests yet'}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        {hasFilters ? 'Try clearing the filters to see all requests.' : 'Approved requests will appear here.'}
      </p>
    </div>
  )
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-5 py-8 text-center">
      <p className="text-sm font-medium text-destructive">Could not load requests</p>
      <p className="mt-1 text-xs text-muted-foreground">{message}</p>
    </div>
  )
}

export function FinanceList() {
  const { state, markAsPaid } = useFinance()
  const allRequests = state.status === 'success' ? state.data : []
  const { filters, setFilters, filtered, options, hasActiveFilters } = useFinanceFilters(allRequests)

  if (state.status === 'loading') return <LoadingSkeleton />
  if (state.status === 'error') return <ErrorState message={state.message} />

  return (
    <div className="space-y-4">
      <FinanceFilters filters={filters} onChange={setFilters} options={options} hasActiveFilters={hasActiveFilters} />

      {filtered.length === 0 ? (
        <EmptyState hasFilters={hasActiveFilters} />
      ) : (
        <>
          <div className="hidden lg:block rounded-2xl border border-slate-100 overflow-hidden shadow-sm bg-white">
            <FinanceTable requests={filtered} onPaid={markAsPaid} />
          </div>
          <div className="flex flex-col gap-3 lg:hidden">
            {filtered.map((req) => <FinanceCard key={req.id} request={req} onPaid={markAsPaid} />)}
          </div>
        </>
      )}
    </div>
  )
}
