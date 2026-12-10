'use client'

import { useState } from 'react'
import { formatCurrency, relativeDate } from '@/lib/format'
import { AlertTriangle, Clock, ExternalLink, FileText } from 'lucide-react'

const SLA_MS = 24 * 60 * 60 * 1000

function getHoursOverdue(submittedAt: string): number | null {
  const ms = Date.now() - new Date(submittedAt).getTime()
  if (ms < SLA_MS) return null
  return Math.floor((ms - SLA_MS) / 3_600_000)
}

function formatOverdue(hours: number): string {
  if (hours < 24) return `${hours}h overdue`
  const days = Math.floor(hours / 24)
  const rem = hours % 24
  return rem > 0 ? `${days}d ${rem}h overdue` : `${days}d overdue`
}
import { approveRequest } from '../services/inbox.service'
import { ApprovalActions } from './ApprovalActions'
import { RejectDialog } from './RejectDialog'
import type { InboxRequest } from '../types'

function getInitials(name: string) {
  return name.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase()
}

const AVATAR_BG = ['#eff6ff', '#f0fdf4', '#fef3c7', '#f5f3ff', '#fce7f3']
const AVATAR_FG = ['#2563eb', '#16a34a', '#b45309', '#7c3aed', '#be185d']

type InboxCardProps = {
  request: InboxRequest
  onDone: (id: string) => void
  index: number
}

export function InboxCard({ request: req, onDone, index }: InboxCardProps) {
  const [isApproving, setIsApproving] = useState(false)
  const [rejectOpen, setRejectOpen] = useState(false)
  const [approveError, setApproveError] = useState<string | null>(null)
  const hoursOverdue = getHoursOverdue(req.submitted_at)

  const avatarBg = AVATAR_BG[index % AVATAR_BG.length]
  const avatarFg = AVATAR_FG[index % AVATAR_FG.length]

  async function handleApprove() {
    setIsApproving(true)
    setApproveError(null)
    try {
      await approveRequest(req.id)
      onDone(req.id)
    } catch (err) {
      setIsApproving(false)
      setApproveError(err instanceof Error ? err.message : 'Approval failed. Please try again.')
    }
  }

  return (
    <div
      className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-200 hover:shadow-md animate-in fade-in-0 slide-in-from-bottom-2"
      style={{ animationFillMode: 'both', animationDuration: '300ms', animationDelay: `${index * 50}ms` }}
    >
      {/* Top accent bar — orange if overdue, blue otherwise */}
      <div
        className="h-1 w-full"
        style={{
          background: hoursOverdue !== null
            ? 'linear-gradient(90deg, #ea580c, #fb923c)'
            : 'linear-gradient(90deg, #2563eb, #60a5fa)',
        }}
      />

      <div className="p-5">
        {/* Header: requester info + amount */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            {/* Avatar */}
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0"
              style={{ backgroundColor: avatarBg, color: avatarFg }}
            >
              {getInitials(req.requester_name)}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold leading-tight truncate" style={{ color: '#0f172a' }}>
                {req.requester_name}
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <Clock size={11} style={{ color: '#94a3b8' }} />
                <span className="text-[11px]" style={{ color: '#94a3b8' }}>
                  {relativeDate(req.submitted_at)}
                </span>
              </div>
            </div>
          </div>

          {/* Amount + badges */}
          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <span className="text-xl font-black tabular-nums" style={{ color: '#0f172a' }}>
              {formatCurrency(req.amount, req.currency)}
            </span>
            <div className="flex flex-col items-end gap-1">
              {hoursOverdue !== null && (
                <span className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: '#fff7ed', color: '#c2410c' }}>
                  <AlertTriangle size={9} />
                  {formatOverdue(hoursOverdue)}
                </span>
              )}
              <span
                className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                style={{ backgroundColor: '#eff6ff', color: '#1d4ed8' }}
              >
                {req.approval_step}
              </span>
            </div>
          </div>
        </div>

        {/* Request description */}
        <div
          className="rounded-xl px-4 py-3 mb-4"
          style={{ backgroundColor: '#f8fafc' }}
        >
          <div className="flex items-start gap-2">
            <FileText size={14} className="shrink-0 mt-0.5" style={{ color: '#64748b' }} />
            <div>
              <p className="text-sm font-semibold leading-snug" style={{ color: '#0f172a' }}>
                {req.description}
              </p>
              <p className="text-xs mt-1" style={{ color: '#64748b' }}>
                {req.category}
                {req.project && ` · ${req.project}`}
                {req.trip && ` · ${req.trip}`}
              </p>
            </div>
          </div>
        </div>

        {/* Quote link */}
        {req.quote_url && (
          <a
            href={req.quote_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium mb-4 transition-colors"
            style={{ color: '#2563eb' }}
          >
            <ExternalLink size={12} />
            View attached quote
          </a>
        )}

        {approveError && (
          <p role="alert" className="text-xs text-destructive mb-3">{approveError}</p>
        )}

        <ApprovalActions
          onApprove={handleApprove}
          onReject={() => setRejectOpen(true)}
          isApproving={isApproving}
        />
      </div>

      <RejectDialog
        open={rejectOpen}
        onClose={() => setRejectOpen(false)}
        requestId={req.id}
        description={req.description}
        onSuccess={() => onDone(req.id)}
      />
    </div>
  )
}
