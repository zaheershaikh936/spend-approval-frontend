import type { Metadata } from 'next'
import { Inbox } from 'lucide-react'
import { PageBanner } from '@/components/common/PageBanner'
import { InboxList } from '@/features/inbox/components/InboxList'

export const metadata: Metadata = {
  title: 'Approval Inbox — Orvane Spend Approval',
}

export default function InboxPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageBanner
        icon={Inbox}
        category="Approvals"
        title="Approval Inbox"
        description="Requests waiting for your decision. Approvals and rejections are final."
      />
      <InboxList />
    </div>
  )
}
