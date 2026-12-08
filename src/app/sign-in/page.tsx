import type { Metadata } from 'next'
import { BrandPanel } from '@/features/sign-in/components/BrandPanel'
import { SignInForm } from '@/features/sign-in/components/SignInForm'

export const metadata: Metadata = {
  title: 'Sign in — Orvane Spend Approval',
}

export default function SignInPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <BrandPanel />
      <SignInForm />
    </main>
  )
}
