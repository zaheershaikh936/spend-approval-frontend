import Link from 'next/link'
import { StatusBadge } from '@/components/common/StatusBadge'
import type { UserRequest } from '../types'

function formatAmount(amount: number, currency: string) {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency }).format(amount)
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function RequestCard({ req }: { req: UserRequest }) {
  return (
    <Link
      href={`/requests/${req.id}`}
      className="block rounded-xl border border-border bg-card px-4 py-4 transition-all hover:bg-accent active:scale-[0.99]"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-medium text-foreground leading-snug">{req.description}</p>
        <div className="shrink-0 mt-0.5">
          <StatusBadge status={req.status} />
        </div>
      </div>

      <p className="mt-1.5 text-xs text-muted-foreground">
        {req.category}
        {req.project && ` · ${req.project}`}
        {req.trip && ` · ${req.trip}`}
        {' · '}{formatDate(req.submitted_at)}
      </p>

      <p className="mt-2.5 text-sm font-semibold tabular-nums text-foreground">
        {formatAmount(req.amount, req.currency)}
      </p>

      {req.rejection_reason && (
        <div className="mt-3 border-t border-border pt-2.5">
          <p className="text-xs text-destructive leading-relaxed">
            <span className="font-medium">Rejection reason:</span> {req.rejection_reason}
          </p>
        </div>
      )}
    </Link>
  )
}
