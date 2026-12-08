import type { Metadata } from 'next'
import { LayoutDashboard } from 'lucide-react'
import { PageBanner } from '@/components/common/PageBanner'
import { DashboardContent } from '@/features/dashboard/components/DashboardContent'

export const metadata: Metadata = {
  title: 'Dashboard — Orvane Spend Approval',
}

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageBanner
        icon={LayoutDashboard}
        category="Overview"
        title="Dashboard"
        description="Spending overview and requests awaiting your action."
      />
      <DashboardContent />
    </div>
  )
}
