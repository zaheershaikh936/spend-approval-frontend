'use client'

import Link from 'next/link'
import { FileText, PlusCircle, Repeat } from 'lucide-react'
import { useState } from 'react'
import { buttonVariants } from '@/components/ui/button'
import { PageBanner } from '@/components/common/PageBanner'
import { MyRequestsList } from '@/features/requests/components/MyRequestsList'
import { RecurringList } from '@/features/recurring/components/RecurringList'

type Tab = 'all' | 'recurring'

export default function MyRequestsPage() {
  const [tab, setTab] = useState<Tab>('all')

  return (
    <div className="flex flex-col gap-6">
      <PageBanner
        icon={FileText}
        category="Requests"
        title="My Requests"
        description="Your submitted requests and their current status."
      />

      <div className="flex items-center justify-between gap-4">
        {/* Tabs */}
        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
          {([
            { id: 'all', label: 'All requests', icon: FileText },
            { id: 'recurring', label: 'Recurring', icon: Repeat },
          ] as { id: Tab; label: string; icon: React.ElementType }[]).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-md transition-colors"
              style={{
                backgroundColor: tab === id ? '#fff' : 'transparent',
                color: tab === id ? '#0f172a' : '#64748b',
                fontWeight: tab === id ? 600 : 400,
                boxShadow: tab === id ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
              }}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        <Link
          href="/requests/new"
          className={buttonVariants({ size: 'sm' }) + ' gap-1.5'}
        >
          <PlusCircle size={14} data-icon="inline-start" />
          New request
        </Link>
      </div>

      {tab === 'all' ? <MyRequestsList /> : <RecurringList />}
    </div>
  )
}
