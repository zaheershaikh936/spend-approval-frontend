import type { Metadata } from 'next'
import { PlusCircle, FileText } from 'lucide-react'
import { PageBanner } from '@/components/common/PageBanner'
import { NewRequestForm } from '@/features/requests/components/NewRequestForm'

export const metadata: Metadata = {
  title: 'New Request — Orvane Spend Approval',
}

export default function NewRequestPage() {
  return (
    <div className="max-w-2xl flex flex-col gap-6">
      <PageBanner
        icon={PlusCircle}
        category="Requests"
        title="New Request"
        description="Describe what you need and submit it for approval."
      />

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 pt-5 pb-4 border-b border-slate-100 flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: '#eff6ff' }}
          >
            <FileText className="w-5 h-5" style={{ color: '#3b82f6' }} />
          </div>
          <div>
            <h3 className="text-sm font-bold" style={{ color: '#0f172a' }}>Request details</h3>
            <p className="text-xs" style={{ color: '#94a3b8' }}>Fill in all required fields</p>
          </div>
        </div>
        <div className="p-6">
          <NewRequestForm />
        </div>
      </div>
    </div>
  )
}
