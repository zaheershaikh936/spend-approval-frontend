'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  PlusCircle,
  FileText,
  Inbox,
  CreditCard,
} from 'lucide-react'
import { cn } from 'cn'
import { useCurrentUser } from '@/hooks/useCurrentUser'

const NAV_ITEMS = [
  { href: '/dashboard',    label: 'Dashboard',      icon: LayoutDashboard, roles: null },
  { href: '/requests/new', label: 'New Request',    icon: PlusCircle,      roles: ['employee', 'manager'] },
  { href: '/requests',     label: 'My Requests',    icon: FileText,        roles: ['employee', 'manager'] },
  { href: '/inbox',        label: 'Approval Inbox', icon: Inbox,           roles: ['manager', 'nadia'] },
  { href: '/finance',      label: 'Finance',        icon: CreditCard,      roles: ['finance'] },
]

type NavItemsProps = { onNavigate?: () => void }

export function NavItems({ onNavigate }: NavItemsProps) {
  const pathname = usePathname()
  const user = useCurrentUser()
  const role = user?.role ?? null

  const visible = NAV_ITEMS.filter(item =>
    item.roles === null || (role && item.roles.includes(role))
  )

  return (
    <nav className="flex flex-col gap-0.5">
      {visible.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href))
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={cn(
              'flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors',
              active ? 'font-medium' : 'hover:bg-slate-50'
            )}
            style={active
              ? { backgroundColor: '#eff6ff', color: '#1d4ed8' }
              : { color: '#64748b' }
            }
          >
            <Icon size={16} strokeWidth={active ? 2 : 1.75} />
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
