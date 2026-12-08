import Link from 'next/link'
import { ArrowUpRight, CheckCircle2, Clock, Inbox } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardAction, CardContent } from '@/components/ui/card'
import { StatusBadge } from './StatusBadge'
import type { PendingRequest } from '../types'

function formatAmount(amount: number, currency: string) {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency }).format(amount)
}

function relativeDate(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const days = Math.floor(diff / 86_400_000)
  const hours = Math.floor(diff / 3_600_000)
  if (hours < 1) return 'Just now'
  if (hours < 24) return `${hours}h ago`
  if (days === 1) return 'Yesterday'
  return `${days}d ago`
}

function getInitials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
}

const AVATAR_COLORS = [
  { bg: '#eff6ff', color: '#1d4ed8' },
  { bg: '#f0fdf4', color: '#16a34a' },
  { bg: '#fef3c7', color: '#b45309' },
  { bg: '#f5f3ff', color: '#7c3aed' },
  { bg: '#fce7f3', color: '#be185d' },
]

function RequestRow({ req, index }: { req: PendingRequest; index: number }) {
  const { bg, color } = AVATAR_COLORS[index % AVATAR_COLORS.length]

  return (
    <Link
      href={`/requests/${req.id}`}
      className="group flex items-center gap-3 rounded-xl px-3 py-2.5 -mx-3 transition-all duration-200 hover:bg-blue-50 active:scale-[0.99]"
    >
      {/* Avatar */}
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-transform duration-200 group-hover:scale-105"
        style={{ backgroundColor: bg, color }}
      >
        {getInitials(req.requester_name)}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate leading-tight" style={{ color: '#0f172a' }}>
          {req.description}
        </p>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="text-[11px]" style={{ color: '#94a3b8' }}>
            {req.requester_name}
          </span>
          <span style={{ color: '#cbd5e1' }}>·</span>
          <span className="text-[11px]" style={{ color: '#94a3b8' }}>
            {req.category}
          </span>
        </div>
      </div>

      {/* Right side */}
      <div className="flex flex-col items-end gap-1 shrink-0">
        <span className="text-sm font-bold tabular-nums" style={{ color: '#0f172a' }}>
          {formatAmount(req.amount, req.currency)}
        </span>
        <div className="flex items-center gap-1.5">
          <StatusBadge status={req.status} />
          <span className="text-[10px]" style={{ color: '#94a3b8' }}>{relativeDate(req.submitted_at)}</span>
        </div>
      </div>

      {/* Hover arrow */}
      <ArrowUpRight
        size={14}
        className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ color: '#2563eb' }}
      />
    </Link>
  )
}

type PendingRequestsCardProps = { requests: PendingRequest[] }

export function PendingRequestsCard({ requests }: PendingRequestsCardProps) {
  return (
    <Card size="sm">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: '#eff6ff' }}
          >
            <Clock size={14} style={{ color: '#2563eb' }} strokeWidth={2} />
          </div>
          <CardTitle>Awaiting your action</CardTitle>
          {requests.length > 0 && (
            <span
              className="ml-1 text-[11px] font-semibold px-1.5 py-0.5 rounded-full"
              style={{ backgroundColor: '#2563eb', color: '#fff' }}
            >
              {requests.length}
            </span>
          )}
        </div>
        <CardAction>
          <Link
            href="/inbox"
            className="text-xs font-medium transition-colors flex items-center gap-1"
            style={{ color: '#2563eb' }}
          >
            View all
            <ArrowUpRight size={12} />
          </Link>
        </CardAction>
      </CardHeader>

      <CardContent>
        {requests.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: '#f0fdf4' }}
            >
              <CheckCircle2 size={22} style={{ color: '#16a34a' }} strokeWidth={1.75} />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold" style={{ color: '#0f172a' }}>All caught up!</p>
              <p className="text-xs mt-0.5" style={{ color: '#94a3b8' }}>
                No requests need your attention right now.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-0.5">
            {requests.slice(0, 5).map((req, i) => (
              <RequestRow key={req.id} req={req} index={i} />
            ))}
            {requests.length > 5 && (
              <Link
                href="/inbox"
                className="flex items-center justify-center gap-1.5 mt-2 py-2 rounded-xl text-xs font-medium transition-colors"
                style={{ color: '#64748b', backgroundColor: '#f8fafc' }}
              >
                <Inbox size={12} />
                {requests.length - 5} more in inbox
              </Link>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
