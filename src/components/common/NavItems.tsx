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

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/requests/new', label: 'New Request', icon: PlusCircle },
  { href: '/requests', label: 'My Requests', icon: FileText },
  { href: '/inbox', label: 'Approval Inbox', icon: Inbox },
  { href: '/finance', label: 'Finance', icon: CreditCard },
]

type NavItemsProps = { onNavigate?: () => void }

export function NavItems({ onNavigate }: NavItemsProps) {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-0.5">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href))
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={cn(
              'flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors',
              active
                ? 'font-medium'
                : 'hover:bg-slate-50'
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
