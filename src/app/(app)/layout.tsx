import { Toaster } from '@/components/ui/sonner'
import { AppSidebar } from '@/components/common/AppSidebar'
import { MobileHeader } from '@/components/common/MobileHeader'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <div className="flex flex-1 flex-col min-w-0">
        <MobileHeader />
        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
      <Toaster position="bottom-right" richColors />
    </div>
  )
}
