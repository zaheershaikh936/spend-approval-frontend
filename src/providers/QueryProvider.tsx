'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

function makeQueryClient(onUnauthorized: () => void) {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        retry: (failureCount, error) => {
          if (error instanceof Error && error.message === 'UNAUTHORIZED') return false
          return failureCount < 2
        },
      },
      mutations: {
        onError: (error) => {
          if (error instanceof Error && error.message === 'UNAUTHORIZED') {
            onUnauthorized()
          }
        },
      },
    },
  })
}

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [queryClient] = useState(() => makeQueryClient(() => router.push('/sign-in')))

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
