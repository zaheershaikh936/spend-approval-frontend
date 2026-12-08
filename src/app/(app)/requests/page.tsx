import type { Metadata } from 'next'
import Link from 'next/link'
import { FileText, PlusCircle } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { PageBanner } from '@/components/common/PageBanner'
import { MyRequestsList } from '@/features/requests/components/MyRequestsList'

export const metadata: Metadata = {
  title: 'My Requests — Orvane Spend Approval',
}

export default function MyRequestsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageBanner
        icon={FileText}
        category="Requests"
        title="My Requests"
        description="Your submitted requests and their current status."
      />

      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium" style={{ color: '#64748b' }}>All requests</p>
        <Link
          href="/requests/new"
          className={buttonVariants({ size: 'sm' }) + ' gap-1.5'}
        >
          <PlusCircle size={14} data-icon="inline-start" />
          New request
        </Link>
      </div>

      <MyRequestsList />
    </div>
  )
}
