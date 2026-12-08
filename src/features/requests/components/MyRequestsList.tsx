'use client'

import Link from 'next/link'
import { Plus, RefreshCcw } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { RequestsTable } from './RequestsTable'
import { RequestCard } from './RequestCard'
import { useMyRequests } from '../hooks/useMyRequests'

function LoadingSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} className="h-[88px] w-full rounded-xl" />
      ))}
    </div>
  )
}

const AVATAR_COLORS = [
  { bg: '#eff6ff', color: '#2563eb' },
  { bg: '#f0fdf4', color: '#16a34a' },
  { bg: '#fef3c7', color: '#b45309' },
  { bg: '#f5f3ff', color: '#7c3aed' },
  { bg: '#fce7f3', color: '#be185d' },
  { bg: '#fff7ed', color: '#c2410c' },
]

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-10 gap-8">
      {/* Illustration */}
      <div className="relative w-64 h-48 select-none">
        {/* Background circle */}
        <div
          className="absolute inset-0 rounded-full"
          style={{ background: 'radial-gradient(circle, #f1f5f9 60%, transparent 100%)' }}
        />

        {/* Floating avatar chips */}
        {[
          { top: '0%', left: '8%', initials: 'AK', idx: 0 },
          { top: '5%', right: '10%', initials: 'RB', idx: 1 },
          { top: '38%', left: '0%', initials: 'JM', idx: 2 },
          { top: '38%', right: '0%', initials: 'SL', idx: 3 },
          { bottom: '8%', left: '12%', initials: 'YC', idx: 4 },
          { bottom: '5%', right: '14%', initials: 'DT', idx: 5 },
        ].map(({ initials, idx, ...pos }) => (
          <div
            key={initials}
            className="absolute w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold shadow-md border-2 border-white"
            style={{ ...pos, backgroundColor: AVATAR_COLORS[idx].bg, color: AVATAR_COLORS[idx].color }}
          >
            {initials}
          </div>
        ))}

        {/* Central card stack */}
        <div className="absolute inset-x-8 inset-y-10 flex flex-col gap-2">
          {/* Card 1 (top, dimmed) */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm px-3 py-2.5 opacity-40">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-slate-200" />
              <div className="flex flex-col gap-1 flex-1">
                <div className="h-2 bg-slate-200 rounded w-3/4" />
                <div className="h-1.5 bg-slate-100 rounded w-1/2" />
              </div>
            </div>
          </div>

          {/* Card 2 (highlighted) */}
          <div
            className="bg-white rounded-xl px-3 py-2.5 shadow-lg"
            style={{ border: '2px solid #2563eb', boxShadow: '0 4px 16px rgba(37,99,235,0.15)' }}
          >
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full" style={{ backgroundColor: '#eff6ff' }} />
              <div className="flex flex-col gap-1 flex-1">
                <div className="h-2 rounded w-4/5" style={{ backgroundColor: '#bfdbfe' }} />
                <div className="h-1.5 rounded w-3/5" style={{ backgroundColor: '#dbeafe' }} />
              </div>
              <div className="w-0.5 h-4 rounded-full" style={{ backgroundColor: '#e2e8f0' }} />
            </div>
          </div>

          {/* Card 3 (bottom, dimmed) */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm px-3 py-2.5 opacity-30">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-slate-200" />
              <div className="flex flex-col gap-1 flex-1">
                <div className="h-2 bg-slate-200 rounded w-2/3" />
                <div className="h-1.5 bg-slate-100 rounded w-1/3" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Text */}
      <div className="text-center flex flex-col gap-1.5">
        <p className="text-base font-bold" style={{ color: '#0f172a' }}>No requests yet</p>
        <p className="text-sm max-w-xs" style={{ color: '#64748b' }}>
          Submit your first spend request and it will appear here once processed.
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <Link href="/requests/new" className={buttonVariants({ size: 'sm' }) + ' gap-1.5'}>
          <Plus size={15} />
          Submit a request
        </Link>
        <Button
          size="sm"
          variant="outline"
          className="gap-1.5"
          onClick={() => window.location.reload()}
        >
          <RefreshCcw size={14} />
          Refresh
        </Button>
      </div>
    </div>
  )
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-5 py-8 text-center">
      <p className="text-sm font-medium text-destructive">Could not load your requests</p>
      <p className="mt-1 text-xs text-muted-foreground">{message}</p>
    </div>
  )
}

export function MyRequestsList() {
  const state = useMyRequests()

  if (state.status === 'loading') return <LoadingSkeleton />
  if (state.status === 'error') return <ErrorState message={state.message} />
  if (state.data.length === 0) return <EmptyState />

  return (
    <>
      <div className="hidden lg:block rounded-2xl border border-slate-100 bg-white overflow-hidden shadow-sm">
        <RequestsTable requests={state.data} />
      </div>
      <div className="flex flex-col gap-3 lg:hidden">
        {state.data.map((req) => (
          <RequestCard key={req.id} req={req} />
        ))}
      </div>
    </>
  )
}
