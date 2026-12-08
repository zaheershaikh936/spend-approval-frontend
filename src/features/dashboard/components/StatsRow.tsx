import { StatCard } from './StatCard'
import type { StatsSummary } from '../types'

type StatsRowProps = { stats: StatsSummary }

function formatAmount(amount: number, currency: string) {
  const formatted = new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
  // Add a space between the currency symbol and the number: £1,234 → £ 1,234
  return formatted.replace(/^([^\d\s]+)(\d)/, '$1 $2')
}

export function StatsRow({ stats }: StatsRowProps) {
  const { pending_count, approved_this_month, total_spend_this_month, currency } = stats

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatCard
        label="Pending approval"
        value={String(pending_count)}
        iconSrc="/icons/clock.json"
        iconBg="#eff6ff"
        iconColor="#2563eb"
        trend="awaiting action"
        accent
        index={0}
      />
      <StatCard
        label="Approved this month"
        value={String(approved_this_month)}
        iconSrc="/icons/check.json"
        iconBg="#f0fdf4"
        iconColor="#16a34a"
        trend="requests"
        index={1}
      />
      <StatCard
        label="Total spend"
        value={formatAmount(total_spend_this_month, currency)}
        iconSrc="/icons/demand.json"
        iconBg="#fef3c7"
        iconColor="#b45309"
        trend="this month"
        index={2}
      />
      <StatCard
        label="Currency"
        value={currency}
        iconSrc="/icons/chart.json"
        iconBg="#f5f3ff"
        iconColor="#7c3aed"
        trend="active"
        index={3}
      />
    </div>
  )
}
