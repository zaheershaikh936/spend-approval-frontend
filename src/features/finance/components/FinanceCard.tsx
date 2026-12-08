import { Card, CardContent } from '@/components/ui/card'
import { StatusBadge } from '@/components/common/StatusBadge'
import { MarkAsPaidButton } from './MarkAsPaidButton'
import { formatCurrency, formatDate } from '@/lib/format'
import type { FinanceRequest } from '../types'

type Props = { request: FinanceRequest; onPaid: (id: string) => void }

export function FinanceCard({ request: req, onPaid }: Props) {
  return (
    <Card size="sm">
      <CardContent className="gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex flex-col gap-0.5">
            <p className="font-medium text-foreground leading-snug">{req.description}</p>
            <p className="text-xs text-muted-foreground">
              {req.requester_name} · {req.category}
              {req.project && ` · ${req.project}`}
              {req.trip && ` · ${req.trip}`}
            </p>
          </div>
          <div className="shrink-0 flex flex-col items-end gap-1">
            <p className="font-semibold tabular-nums">{formatCurrency(req.amount, req.currency)}</p>
            <StatusBadge status={req.status} />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">Approved {formatDate(req.approved_at)}</p>
          {req.status === 'approved' && <MarkAsPaidButton id={req.id} onPaid={onPaid} />}
          {req.status === 'paid' && req.paid_at && (
            <p className="text-xs text-muted-foreground">Paid {formatDate(req.paid_at)}</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
