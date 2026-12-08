import type { Metadata } from 'next'
import { CreditCard } from 'lucide-react'
import { PageBanner } from '@/components/common/PageBanner'
import { FinanceList } from '@/features/finance/components/FinanceList'

export const metadata: Metadata = {
  title: 'Finance Dashboard — Orvane Spend Approval',
}

export default function FinancePage() {
  return (
    <div className="flex flex-col gap-6">
      <PageBanner
        icon={CreditCard}
        category="Finance"
        title="Finance Dashboard"
        description="Approved requests awaiting payment. Mark each as paid once processed."
      />
      <FinanceList />
    </div>
  )
}
