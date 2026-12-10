'use client'

import { StatsRow } from './StatsRow'
import { SpendingBreakdown } from './SpendingBreakdown'
import { PendingRequestsCard } from './PendingRequestsCard'
import { DashboardSkeleton } from './DashboardSkeleton'
import { SLABanner } from './SLABanner'
import { useDashboard } from '../hooks/useDashboard'
import { useSLA } from '../hooks/useSLA'
import { useCurrentUser } from '@/hooks/useCurrentUser'

function ErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-5 py-8 text-center">
      <p className="text-sm font-medium text-destructive">Failed to load dashboard</p>
      <p className="mt-1 text-xs text-muted-foreground">{message}</p>
    </div>
  )
}

export function DashboardContent() {
  const state = useDashboard()
  const sla = useSLA()
  const user = useCurrentUser()

  if (state.status === 'loading') return <DashboardSkeleton />
  if (state.status === 'error') return <ErrorState message={state.message} />

  const { stats, spending, pending_requests } = state.data
  const isEmployee = user?.role === 'employee'

  return (
    <div className="flex flex-col gap-6">
      {sla.data && sla.data.overdue_count > 0 && <SLABanner data={sla.data} />}
      <StatsRow stats={stats} />
      <SpendingBreakdown spending={spending} />
      {!isEmployee && <PendingRequestsCard requests={pending_requests} />}
    </div>
  )
}
