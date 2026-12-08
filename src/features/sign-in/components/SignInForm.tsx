'use client'

import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { FieldWrapper } from '@/components/form/FieldWrapper'
import { useSignIn } from '../hooks/useSignIn'
import { DemoRoles } from './DemoRoles'

function MobileLogo() {
  return (
    <div className="flex items-center gap-2.5 mb-10 lg:hidden">
      <div className="flex size-7 items-center justify-center rounded-[6px] bg-primary">
        <span className="text-xs font-bold text-primary-foreground select-none">O</span>
      </div>
      <span className="text-sm font-semibold tracking-tight text-foreground">Orvane Group</span>
    </div>
  )
}

export function SignInForm() {
  const { register, handleSubmit, errors, isLoading, fillDemoRole } = useSignIn()
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="flex flex-col justify-center overflow-y-auto px-6 py-10 lg:px-10">
      <div className="mx-auto w-full max-w-sm">
        <MobileLogo />

        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Sign in</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Access your spend approval workspace.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
          <FieldWrapper id="email" label="Email" error={errors.email}>
            <Input
              id="email"
              type="email"
              placeholder="you@orvane.com"
              autoComplete="email"
              aria-invalid={!!errors.email}
              {...register('email')}
            />
          </FieldWrapper>

          <FieldWrapper id="password" label="Password" error={errors.password}>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                autoComplete="current-password"
                aria-invalid={!!errors.password}
                className="pr-10"
                {...register('password')}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </FieldWrapper>

          {errors.root && (
            <p role="alert" className="text-sm text-destructive">
              {errors.root}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>

        <DemoRoles onSelect={fillDemoRole} />
      </div>
    </div>
  )
}
