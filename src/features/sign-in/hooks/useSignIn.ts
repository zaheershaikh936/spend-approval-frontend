'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useQueryClient } from '@tanstack/react-query'
import { signIn } from '../services/sign-in.service'
import type { SignInFormValues } from '../types'

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

export function useSignIn() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  })

  async function onSubmit(values: SignInFormValues) {
    setIsLoading(true)
    try {
      const { token } = await signIn(values)
      localStorage.setItem('token', token)
      queryClient.clear()   // clear any stale cache from a previous session
      router.push('/dashboard')
    } catch (err) {
      setError('root', { message: err instanceof Error ? err.message : 'Sign in failed' })
    } finally {
      setIsLoading(false)
    }
  }

  function fillDemoRole(email: string, password: string) {
    setValue('email', email, { shouldDirty: true })
    setValue('password', password, { shouldDirty: true })
  }

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    errors: {
      email: errors.email?.message,
      password: errors.password?.message,
      root: errors.root?.message,
    },
    isLoading,
    fillDemoRole,
  }
}
