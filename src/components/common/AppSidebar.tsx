import Link from 'next/link'
import { NavItems } from './NavItems'
import { LogoutButton } from './LogoutButton'
import { NotificationBell } from '@/features/notifications/components/NotificationBell'

function OrvaneWordmark() {
  return (
    <Link href="/dashboard" className="flex items-center gap-2.5 px-3 py-1">
      <div className="flex size-7 items-center justify-center rounded-[6px] bg-primary shrink-0">
        <span className="text-xs font-bold text-primary-foreground select-none">O</span>
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-[13px] font-semibold tracking-tight" style={{ color: '#0f172a' }}>
          Orvane
        </span>
        <span className="text-[10px] tracking-wide uppercase" style={{ color: '#94a3b8' }}>
          Spend Approval
        </span>
      </div>
    </Link>
  )
}

export function AppSidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-56 shrink-0 border-r border-slate-100 bg-white h-screen sticky top-0 overflow-y-auto">
      <div className="px-3 py-5 border-b border-slate-100">
        <OrvaneWordmark />
      </div>
      <div className="flex-1 px-3 py-4">
        <NavItems />
      </div>
      <div className="px-3 py-4 border-t border-slate-100 flex flex-col gap-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs text-slate-400">Notifications</span>
          <NotificationBell />
        </div>
        <LogoutButton />
      </div>
    </aside>
  )
}
