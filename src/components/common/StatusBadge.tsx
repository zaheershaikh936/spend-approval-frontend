import type { RequestStatus } from '@/features/requests/types'

const STATUS_CONFIG: Record<RequestStatus, { label: string; bg: string; color: string }> = {
  pending: { label: 'Pending', bg: '#fef3c7', color: '#b45309' },
  approved: { label: 'Approved', bg: '#dcfce7', color: '#16a34a' },
  rejected: { label: 'Rejected', bg: '#fee2e2', color: '#dc2626' },
  paid: { label: 'Paid', bg: '#dbeafe', color: '#1d4ed8' },
  unpaid: { label: 'Unpaid', bg: '#f1f5f9', color: '#64748b' },
}

export function StatusBadge({ status }: { status: RequestStatus }) {
  const { label, bg, color } = STATUS_CONFIG[status]
  return (
    <span
      className="text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap"
      style={{ backgroundColor: bg, color }}
    >
      {label}
    </span>
  )
}
