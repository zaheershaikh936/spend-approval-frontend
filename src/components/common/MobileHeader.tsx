'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu } from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { NavItems } from './NavItems'
import { LogoutButton } from './LogoutButton'
import { NotificationBell } from '@/features/notifications/components/NotificationBell'

export function MobileHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-white sticky top-0 z-40">
      <Link href="/dashboard" className="flex items-center gap-2">
        <div className="flex size-6 items-center justify-center rounded-[5px] bg-primary">
          <span className="text-[10px] font-bold text-primary-foreground select-none">O</span>
        </div>
        <span className="text-sm font-semibold tracking-tight text-foreground">Orvane</span>
      </Link>

      <div className="flex items-center gap-1">
        <NotificationBell />
        <Button variant="ghost" size="icon" onClick={() => setOpen(true)} aria-label="Open navigation">
          <Menu size={18} />
        </Button>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-64 p-0 flex flex-col">
          <SheetHeader className="px-4 py-4 border-b border-border">
            <SheetTitle className="text-sm font-semibold text-left">Navigation</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col flex-1 px-3 py-4">
            <NavItems onNavigate={() => setOpen(false)} />
          </div>
          <div className="px-3 py-4 border-t border-border">
            <LogoutButton />
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
