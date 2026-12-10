'use client'

import { useState, useEffect } from 'react'

type JwtPayload = { sub: string; email: string; role: string; exp: number }

function decodeJwt(token: string): JwtPayload | null {
  try {
    const payload = token.split('.')[1]
    return JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')))
  } catch {
    return null
  }
}

export function useCurrentUser() {
  const [user, setUser] = useState<JwtPayload | null>(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) setUser(decodeJwt(token))
  }, [])

  return user
}
