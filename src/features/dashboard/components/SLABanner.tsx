import Link from 'next/link'
import { AlertTriangle, ArrowRight } from 'lucide-react'
import type { SLAData } from '../services/sla.service'

function formatHours(h: number): string {
  if (h < 24) return `${h}h`
  const days = Math.floor(h / 24)
  const rem = h % 24
  return rem > 0 ? `${days}d ${rem}h` : `${days}d`
}

export function SLABanner({ data }: { data: SLAData }) {
  if (data.overdue_count === 0) return null

  const { overdue_count, sla_hours, requests } = data
  const worst = requests.reduce((a, b) => (a.hours_overdue > b.hours_overdue ? a : b))

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 animate-in fade-in-0 slide-in-from-top-2 duration-300">
      <div className="flex items-start gap-3 min-w-0">
        <div className="mt-0.5 shrink-0 w-7 h-7 rounded-lg flex items-center justify-center bg-orange-100">
          <AlertTriangle size={14} className="text-orange-600" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-orange-900">
            {overdue_count} request{overdue_count !== 1 ? 's' : ''} overdue — past {sla_hours}h SLA
          </p>
          <p className="text-xs text-orange-700 mt-0.5 truncate">
            Longest waiting: <span className="font-medium">{worst.requester_name}</span>
            {' · '}{worst.description} · {formatHours(worst.hours_overdue)} overdue
          </p>
        </div>
      </div>

      <Link
        href="/inbox"
        className="flex items-center gap-1 text-xs font-semibold text-orange-700 hover:text-orange-900 transition-colors shrink-0"
      >
        Review
        <ArrowRight size={12} />
      </Link>
    </div>
  )
}
