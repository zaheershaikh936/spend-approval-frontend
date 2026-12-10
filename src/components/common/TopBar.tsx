'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Menu, LogOut } from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { NavItems } from './NavItems'
import { NotificationBell } from '@/features/notifications/components/NotificationBell'
import { useCurrentUser } from '@/hooks/useCurrentUser'
import { useQueryClient } from '@tanstack/react-query'

function UserChip({ email }: { email: string }) {
  const displayName = email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
  const initials = displayName.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()

  return (
    <div className="flex items-center gap-2">
      <div className="flex size-7 items-center justify-center rounded-full bg-primary/10 shrink-0">
        <span className="text-[11px] font-semibold text-primary select-none">{initials}</span>
      </div>
      <span className="hidden sm:block text-sm font-medium text-foreground max-w-[140px] truncate">
        {displayName}
      </span>
    </div>
  )
}

export function TopBar() {
  const [open, setOpen] = useState(false)
  const user = useCurrentUser()
  const router = useRouter()
  const queryClient = useQueryClient()

  function handleLogout() {
    localStorage.removeItem('token')
    queryClient.clear()   // wipe all cached data so next login fetches fresh
    router.push('/sign-in')
  }

  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-white sticky top-0 z-40 h-14">
      {/* Logo — visible on mobile only; desktop shows sidebar wordmark */}
      <Link href="/dashboard" className="lg:hidden flex items-center gap-2">
        <div className="flex size-6 items-center justify-center rounded-[5px] bg-primary">
          <span className="text-[10px] font-bold text-primary-foreground select-none">O</span>
        </div>
        <span className="text-sm font-semibold tracking-tight text-foreground">Orvane</span>
      </Link>

      {/* Desktop spacer so right group stays right */}
      <div className="hidden lg:block" />

      {/* Right group: Bell | User | Sign out | (mobile) Hamburger */}
      <div className="flex items-center gap-1">
        <NotificationBell />

        {user && (
          <>
            <div className="mx-1 h-5 w-px bg-slate-200 hidden sm:block" />
            <UserChip email={user.email} />
          </>
        )}

        <div className="mx-1 h-5 w-px bg-slate-200" />

        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 text-muted-foreground hover:text-foreground px-2"
          onClick={handleLogout}
        >
          <LogOut size={15} strokeWidth={1.75} />
          <span className="hidden sm:inline text-sm">Sign out</span>
        </Button>

        {/* Hamburger — mobile only */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open navigation"
        >
          <Menu size={18} />
        </Button>
      </div>

      {/* Mobile nav sheet */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-64 p-0 flex flex-col">
          <SheetHeader className="px-4 py-4 border-b border-border">
            <SheetTitle className="text-sm font-semibold text-left">Navigation</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col flex-1 px-3 py-4">
            <NavItems onNavigate={() => setOpen(false)} />
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
