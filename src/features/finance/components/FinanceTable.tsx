import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { StatusBadge } from '@/components/common/StatusBadge'
import { MarkAsPaidButton } from './MarkAsPaidButton'
import { formatCurrency, formatDate } from '@/lib/format'
import type { FinanceRequest } from '../types'

type Props = { requests: FinanceRequest[]; onPaid: (id: string) => void }

export function FinanceTable({ requests, onPaid }: Props) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="pl-5">Description</TableHead>
          <TableHead>Requester</TableHead>
          <TableHead>Category</TableHead>
          <TableHead className="text-right">Amount</TableHead>
          <TableHead>Approved</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="pr-5" />
        </TableRow>
      </TableHeader>
      <TableBody>
        {requests.map((req) => (
          <TableRow key={req.id}>
            <TableCell className="pl-5 py-3">
              <p className="font-medium text-foreground leading-snug">{req.description}</p>
              {(req.project || req.trip) && (
                <p className="text-xs text-muted-foreground mt-0.5">{req.project ?? req.trip}</p>
              )}
            </TableCell>
            <TableCell className="text-sm text-muted-foreground">{req.requester_name}</TableCell>
            <TableCell className="text-sm text-muted-foreground">{req.category}</TableCell>
            <TableCell className="text-right font-medium tabular-nums">
              {formatCurrency(req.amount, req.currency)}
            </TableCell>
            <TableCell className="text-sm text-muted-foreground">{formatDate(req.approved_at)}</TableCell>
            <TableCell><StatusBadge status={req.status} /></TableCell>
            <TableCell className="pr-5">
              {req.status === 'approved' && <MarkAsPaidButton id={req.id} onPaid={onPaid} />}
              {req.status === 'paid' && req.paid_at && (
                <span className="text-xs text-muted-foreground">Paid {formatDate(req.paid_at)}</span>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
