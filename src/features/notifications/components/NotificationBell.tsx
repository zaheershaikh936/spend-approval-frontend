'use client'

import { useState, useRef, useEffect } from 'react'
import { Bell, Check, CheckCheck, X } from 'lucide-react'
import { useNotifications } from '../hooks/useNotifications'
import type { Notification, NotificationType } from '../types'

const TYPE_STYLES: Record<NotificationType, { dot: string; label: string }> = {
  approved: { dot: '#16a34a', label: 'Approved' },
  rejected: { dot: '#dc2626', label: 'Rejected' },
  paid:     { dot: '#2563eb', label: 'Paid' },
  submitted:{ dot: '#f59e0b', label: 'New request' },
}

function relativeTime(iso: string): string {
  const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

function NotificationItem({ n, onRead }: { n: Notification; onRead: (id: string) => void }) {
  const style = TYPE_STYLES[n.type] ?? TYPE_STYLES.submitted

  return (
    <div
      className={`flex gap-3 px-4 py-3 cursor-pointer transition-colors hover:bg-slate-50 ${!n.read ? 'bg-blue-50/50' : ''}`}
      onClick={() => !n.read && onRead(n.id)}
    >
      <div className="mt-1.5 shrink-0 w-2 h-2 rounded-full" style={{ backgroundColor: n.read ? '#e2e8f0' : style.dot }} />
      <div className="flex-1 min-w-0">
        <p className={`text-sm leading-snug ${n.read ? 'text-slate-500' : 'text-slate-800 font-medium'}`}>
          {n.message}
        </p>
        <p className="text-[11px] text-slate-400 mt-0.5">{relativeTime(n.created_at)}</p>
      </div>
    </div>
  )
}

export function NotificationBell() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { notifications, unreadCount, markRead, markAllRead } = useNotifications()

  // Close on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      {/* Bell button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative flex items-center justify-center w-8 h-8 rounded-lg transition-colors hover:bg-slate-100"
        aria-label="Notifications"
      >
        <Bell size={16} className="text-slate-500" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center min-w-[16px] h-4 rounded-full text-[10px] font-bold text-white px-1"
            style={{ backgroundColor: '#dc2626' }}>
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 top-10 w-80 rounded-xl border border-slate-200 bg-white shadow-lg z-50 overflow-hidden animate-in fade-in-0 slide-in-from-top-2 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-slate-800">Notifications</span>
              {unreadCount > 0 && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: '#2563eb' }}>
                  {unreadCount}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              {unreadCount > 0 && (
                <button
                  onClick={() => markAllRead()}
                  className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 transition-colors px-2 py-1 rounded-lg hover:bg-slate-100"
                >
                  <CheckCheck size={12} />
                  Mark all read
                </button>
              )}
              <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100">
                <X size={14} />
              </button>
            </div>
          </div>

          {/* List */}
          <div className="max-h-80 overflow-y-auto divide-y divide-slate-50">
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 gap-2">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                  <Check size={18} className="text-slate-400" />
                </div>
                <p className="text-sm text-slate-400">All caught up!</p>
              </div>
            ) : (
              notifications.map((n) => (
                <NotificationItem key={n.id} n={n} onRead={markRead} />
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
