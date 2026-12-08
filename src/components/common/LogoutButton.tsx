'use client'

import { useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function LogoutButton() {
  const router = useRouter()

  function handleLogout() {
    localStorage.removeItem('token')
    router.push('/sign-in')
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground px-3"
      onClick={handleLogout}
    >
      <LogOut size={16} strokeWidth={1.75} />
      Sign out
    </Button>
  )
}
