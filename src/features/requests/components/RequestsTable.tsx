import Link from 'next/link'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import { StatusBadge } from '@/components/common/StatusBadge'
import type { UserRequest } from '../types'

function formatAmount(amount: number, currency: string) {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency }).format(amount)
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function RequestsTable({ requests }: { requests: UserRequest[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="pl-5">Description</TableHead>
          <TableHead>Category</TableHead>
          <TableHead className="text-right">Amount</TableHead>
          <TableHead>Submitted</TableHead>
          <TableHead className="pr-5">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {requests.map((req) => (
          <TableRow key={req.id} className="group">
            <TableCell className="pl-5 py-3">
              <Link href={`/requests/${req.id}`} className="block">
                <p className="font-medium text-foreground group-hover:text-foreground leading-snug">
                  {req.description}
                </p>
                {req.rejection_reason && (
                  <p className="mt-0.5 text-xs text-destructive line-clamp-1">
                    Reason: {req.rejection_reason}
                  </p>
                )}
              </Link>
            </TableCell>
            <TableCell className="text-muted-foreground">{req.category}</TableCell>
            <TableCell className="text-right font-medium tabular-nums">
              {formatAmount(req.amount, req.currency)}
            </TableCell>
            <TableCell className="text-muted-foreground">{formatDate(req.submitted_at)}</TableCell>
            <TableCell className="pr-5">
              <StatusBadge status={req.status} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
